#!/usr/bin/env python3
"""Check the exported HTML rather than source-only metadata declarations.
Usage: python3 scripts/check-seo.py [out-directory]. Standard library only.
"""
import json
import os
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urlparse, unquote
from xml.etree import ElementTree as ET

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.meta={}; self.links=[]; self.images=[]; self.ids=set(); self.h1=0; self.schemas=[]; self.current=None; self.text=[]
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag=='meta': self.meta[a.get('property',a.get('name',''))]=a.get('content','')
        if tag=='link': self.links.append(a)
        if tag=='a' and a.get('href'): self.links.append(a)
        if tag=='img': self.images.append(a)
        if tag=='h1': self.h1+=1
        if tag=='script' and a.get('type')=='application/ld+json': self.current=''
    def handle_data(self,data):
        if self.current is not None: self.current+=data
        else: self.text.append(data)
    def handle_endtag(self,tag):
        if tag=='script' and self.current is not None:
            self.schemas.append(json.loads(self.current)); self.current=None

# The guide indexes, English and French: lists of guides, not guides.
GUIDE_HUBS = {'/guides/', '/fr/guides/'}
root=Path(sys.argv[1] if len(sys.argv)>1 else 'out')
site='https://runtomax.com'
urls=[e.text for e in ET.parse(root/'sitemap.xml').findall('.//{*}loc')]
errors=[]; pages={}; image_count=0; schema_count=0

def check(ok,message):
    if not ok: errors.append(message)
llms=(root/'llms.txt').read_text()
release_headings = re.findall(r'^## Current version: RunToMax ([0-9]+(?:\.[0-9]+){0,2}) \(App Store\)$', llms, re.M)
check(len(release_headings) == 1, 'llms.txt must identify exactly one numeric App Store release')
public_version = release_headings[0] if release_headings else ''
if 'RUNTOMAX_APP_STORE_VERSION' in os.environ:
    check(public_version == os.environ['RUNTOMAX_APP_STORE_VERSION'], 'llms.txt differs from App Store lookup')

for url in urls:
    path=urlparse(url).path
    file=root/path.lstrip('/')/'index.html'
    if not file.exists(): errors.append(f'{path}: missing export'); continue
    p=Page(file.read_text()); pages[path]=p
    check(p.h1==1,f'{path}: expected one H1')
    canon=[x['href'] for x in p.links if x.get('rel')=='canonical']
    check(canon==[url],f'{path}: canonical {canon}')
    check(p.meta.get('og:url')==url,f'{path}: social URL {p.meta.get("og:url")}')
    check(bool(p.meta.get('og:title')) and bool(p.meta.get('twitter:title')),f'{path}: missing social title')
    check(bool(p.meta.get('description')),f'{path}: missing description')
    if path not in ('/','/fr/'):
        check(p.meta.get('description')==p.meta.get('og:description')==p.meta.get('twitter:description'),f'{path}: mismatched descriptions')
    for i in p.images:
        image_count+=1
        check(bool(i.get('alt')),f'{path}: empty image alt')
        check(int(i.get('width',0))>0 and int(i.get('height',0))>0,f'{path}: missing image dimensions')
    nodes=[]
    for schema in p.schemas: nodes.extend(schema.get('@graph',[schema])); schema_count+=1
    app=next((n for n in nodes if n.get('@type')=='SoftwareApplication'),{})
    if path in ('/', '/faq/', '/fr/', '/fr/faq/'):
        check(app.get('softwareVersion')==public_version,f'{path}: public version missing')
        currency = 'EUR' if path.startswith('/fr/') else 'USD'
        prices = {'0'} if path == '/fr/' else {'0', '29.99', '6.99' if currency == 'EUR' else '5.99'}
        offers = app.get('offers', [])
        check({o['price'] for o in offers} == prices, f'{path}: offers differ from page')
        check(all(o['priceCurrency'] == currency for o in offers), f'{path}: wrong currency')
        for price in prices - {'0'}:
            shown = price.replace('.', ',') if currency == 'EUR' else price
            check(shown in ' '.join(p.text), f'{path}: missing visible price {shown}')
    else:
        check(not any('offers' in n for n in nodes), f'{path}: unexpected subscription offers')
    if path in ('/', '/fr/', '/guides/', '/fr/guides/', '/faq/', '/fr/faq/') or path.startswith(('/features/', '/fr/fonctionnalites/')):
        store = [a for a in p.links if urlparse(a.get('href', '')).hostname == 'apps.apple.com' and 'rel' not in a]
        ids = [a.get('id', '') for a in store]
        check(bool(ids) and len(set(ids)) == len(ids) and all(i.startswith('app-store-') for i in ids), f'{path}: missing or duplicate placement')
        check(all(parse_qs(urlparse(a['href']).query).get('ct') == ['website'] for a in store), f'{path}: website campaign')
        if path == '/':
            check(set(ids) == {'app-store-' + i for i in ('nav','hero','pricing','footer')}, 'Homepage placements')
    if path.startswith(('/guides/', '/fr/guides/')) and path not in GUIDE_HUBS:
        article=next((n for n in nodes if n.get('@type')=='BlogPosting'),{})
        check(p.meta.get('author') == article.get('author', {}).get('name') == 'RunToMax', f'{path}: article attribution mismatch')
        check(p.meta.get('og:image') == p.meta.get('twitter:image') == article.get('image'), f'{path}: inconsistent article image')
        check((root / urlparse(article.get('image', '')).path.lstrip('/')).is_file(), f'{path}: missing article image')
        check(article.get('url')==url,f'{path}: missing article URL')
        check(article.get('datePublished') and article.get('dateModified'),f'{path}: missing dates')
        check(p.meta.get('og:type')=='article',f'{path}: wrong social type')
        check(any(n.get('@type')=='BreadcrumbList' for n in nodes),f'{path}: missing breadcrumbs')
        text=' '.join(p.text)
        version, byline = ('1.4', 'Par ') if path.startswith('/fr/') else ('1.3.5', 'By ')
        if path in ('/guides/apple-watch-run-map-missing/',
                    '/guides/send-interval-workout-garmin-connect/'):
            version = '1.4'
        if path in ('/guides/apple-watch-vo2-max-accuracy/', '/fr/guides/fiabilite-vo2-max-apple-watch/'):
            version = '1.4.1'
        if path in ('/guides/apple-watch-heart-rate-zones/', '/guides/apple-watch-target-pace/',
                    '/guides/interval-workouts-apple-watch/', '/fr/guides/fractionne-apple-watch/',
                    '/guides/stryd-power-apple-watch/', '/guides/half-marathon-time-predictor/',
                    '/guides/apple-watch-running-pace/', '/guides/apple-watch-running-cadence/',
                    '/guides/running-pace-calculator/'):
            version = '1.5.2'
        if path in ('/guides/track-running-shoe-mileage/', '/guides/half-marathon-pace-chart/'):
            version = '1.4.4'
        if path == '/guides/apple-watch-treadmill-distance/':
            version = '1.4.6'
        if path == '/guides/apple-watch-zone-2-alert/':
            version = '1.4.8'
        if path in ('/guides/apple-watch-5k-training-plan/', '/guides/run-apple-watch-without-iphone/'):
            version = '1.5.0'
        if path == '/guides/apple-watch-half-marathon-distance/':
            version = '1.4.7'
        if path in ('/guides/apple-watch-running-voice-cues/', '/guides/garmin-treadmill-calibrate-and-save/'):
            version = '1.4.3'
        if path in ('/guides/apple-watch-running-pace/', '/guides/apple-watch-running-cadence/',
                    '/guides/running-pace-calculator/', '/guides/stryd-power-apple-watch/'):
            check('You → Apple Watch → Edit run screens' in text, f'{path}: verify Watch editor label')
        if path == '/fr/guides/fractionne-apple-watch/':
            check('Créer une séance' in text and 'Créer un nouveau' not in text, 'Check French builder label')
        check(f"RunToMax {version} ·" in text and byline in text,f'{path}: missing visible attribution/version')
    for a in p.links:
        href=urlparse(a.get('href',''))
        if href.scheme and (href.scheme not in ('http','https') or href.netloc!='runtomax.com'):continue
        target=unquote(href.path) or path
        if not target.startswith('/'): continue
        if target in ('/privacy', '/terms', '/support'):
            check(False, f'{path}: link directly to {target}/')
        dest=root/target.lstrip('/')
        check(dest.is_file() or (dest/'index.html').is_file(),f'{path}: broken local link {target}')
for path,p in pages.items():
    for a in p.links:
        if a.get('hreflang') not in ('en','fr'):continue
        other=urlparse(a['href']).path
        if other in pages:
            check(any(urlparse(b.get('href','')).path==path for b in pages[other].links if b.get('hreflang')),f'{path}: non-reciprocal hreflang')
check(len(urls)==len(set(urls)), 'Duplicate sitemap URLs')
guide_paths = {path for path in pages if path.startswith(('/guides/', '/fr/guides/')) and path not in GUIDE_HUBS}
for path in guide_paths:
    store_links = [link for link in pages[path].links
                   if urlparse(link.get('href', '')).hostname == 'apps.apple.com'
                   and urlparse(link['href']).path.rstrip('/').endswith('/id6767669260')]
    check(store_links, f'{path}: no RunToMax App Store link')
    ids = [link.get('id', '') for link in store_links]
    check(all(i.startswith('app-store-') for i in ids) and len(ids) == len(set(ids)),
          f'{path}: each App Store link needs a distinct placement ID')
    for link in store_links:
        target = urlparse(link['href'])
        check(target.scheme == 'https' and parse_qs(target.query) ==
              {'pt': ['126426469'], 'ct': ['website-guides'], 'mt': ['8']},
              f'{path}: unexpected guide campaign link {link["href"]}')
# Each hub lists only its own language; together they list every guide.
hub = pages['/guides/']
cards = [a['href'] for a in hub.links if 'data-guide-card' in a and a.get('href', '').startswith('/guides/') and a['href'] not in GUIDE_HUBS]
check(not any(a.get('href', '').startswith('/fr/guides/') and a['href'] not in GUIDE_HUBS for a in hub.links), 'English guide hub lists French guides')
fr_hub = pages['/fr/guides/']
fr_cards = [a['href'] for a in fr_hub.links if 'data-guide-card' in a and a.get('href', '').startswith('/fr/guides/') and a['href'] not in GUIDE_HUBS]
check(not any(a.get('href', '').startswith('/guides/') and a['href'] not in GUIDE_HUBS for a in fr_hub.links), 'French guide hub lists English guides')
check(len(cards + fr_cards) == len(guide_paths), 'Each article must have one hub card')
check(all('editorial' in pages[path].ids for path in GUIDE_HUBS), 'Missing guide editorial notes')
check(set(cards) | set(fr_cards) == guide_paths, 'Guide hubs and sitemap disagree')
collection = next((s for s in hub.schemas if s.get('@type') == 'CollectionPage'), {})
items = collection.get('mainEntity', {}).get('itemListElement', [])
check([i.get('url') for i in items] == [site + path for path in cards], 'Guide schema differs from visible list')
llms_guides = set(re.findall(r'\]\(https://runtomax\.com(/(?:fr/)?guides/[^/)]+/)\)', llms))
check(llms_guides == guide_paths, 'Guide links in llms.txt and sitemap disagree')
for path in guide_paths | GUIDE_HUBS:
    for agent in ('robots', 'googlebot'):
        check('noindex' not in pages[path].meta.get(agent, '').lower(), f'{path}: noindex for {agent}')
check('No free tier' not in llms,'Stale llms facts')
# The interval guide documents the Workouts row on the You tab.
check('You → Workouts' in (root/'guides/interval-workouts-apple-watch/index.html').read_text(),'Wrong public interval navigation')
if errors:
    print('\n'.join(errors));sys.exit(1)
print(f'PASS: {len(pages)} pages; canonical/social metadata, internal links, hreflang, {image_count} image dimensions, {schema_count} JSON-LD blocks, guide metadata and release facts.')
