# Rebuilds the 5-letter pool of site/words-{en,es,pt}.js from the most common words
# (1-dec-2026, Rafael: "like perchance.org/fiveletter"). With "Make it memorable" off,
# 3 words are three of these (fresh-WHITE-staff-3); 2, 4 and 5 words use them too.
# The other lengths (3, 4, 6, 7, 8, used only to meet a max length) are left as they are.
#
#   python3 common5.py review   NaN checks every frequent word not on the list yet; two models score safety
#   python3 common5.py build    rewrites only the `5:` block of each words file
#
# Answers are cached in picture/common5/ (gitignored), like picture.py.
import json, math, re, secrets, sys
from wordfreq import top_n_list
import picture as P

FLOOR = 3.5   # Zipf frequency: roughly the 2,000 most common a-z 5-letter words per language
REVIEW = ('These {name} words may appear in random passwords like "fresh-WHITE-staff-3". For each word answer 1 if it is a '
          'real, correctly spelled, everyday {name} word exactly as written, one most adults know (any part of speech: '
          'plurals, verb forms and small words like "about" are fine). Answer 0 if it is a name of a person, place or '
          'team, a brand, an abbreviation, a word from another language, slang, a misspelling or a word missing its '
          'accent (camion for camión, voce for você). Answer JSON only, every word once: {{"word": 1, ...}}\nWords: {words}')


def site_pool(lang, L=5):
    src = open(f'../../site/words-{lang}.js').read()
    return re.search(rf'\n  {L}: `([^`]*)`', src)[1].split()


def block(lang):
    return set(w for line in open('blocklist.txt') if not line.startswith('#') for w in line.split()) | P.MEMO_DROP[lang]


def new_words(lang):
    """Frequent a-z 5-letter words not on today's list (today's list passed a NaN review in Sep)."""
    old = set(site_pool(lang))
    top = (w for w in top_n_list(lang, 100000) if len(w) == 5 and re.fullmatch('[a-z]{5}', w))
    return sorted(w for w in top if w not in old and P.zipf(w, lang) >= FLOOR)


def answers(lang, kind):
    out = {}
    for f in P.glob.glob(f'{P.OUT}/common5/{lang}-{kind}*.json'):
        for k, v in json.load(open(f)).items():
            out[k.strip().lower()] = v
    return out


def review():
    tasks = []
    for lang, name in P.LANGS.items():
        ws = new_words(lang)
        for i in range(0, len(ws), 150):
            chunk = ' '.join(ws[i:i + 150])
            tasks.append((f'common5/{lang}-ok-{i // 150:03d}', REVIEW.format(name=name, words=chunk), 'deepseek-v4-flash'))
            tasks.append((f'common5/{lang}-ok2-{i // 150:03d}', REVIEW.format(name=name, words=chunk), 'glm5.3-flash'))
            for model in ('deepseek-v4-flash', 'glm5.3-flash'):
                tasks.append((f'common5/{lang}-safe-{model[:4]}-{i // 150:03d}', P.SAFETY.format(name=name, words=chunk), model))
        print(lang, len(ws), 'new candidates', flush=True)
    P.pmap(lambda t: P.ask(t[0], t[1], model=t[2]), tasks, workers=6)


def clitic(w, lang):
    """ES/PT verb + attached pronoun (darle, verla, hazlo, ponte): common, but they read as two words."""
    if lang == 'en' or not re.search(r'(lo|la|le|me|te|se|nos)$', w): return False
    base = w[:-3] if w.endswith('nos') else w[:-2]
    return re.search(r'[aei]r$', base) is not None or base in {'haz', 'pon', 'den', 'dame', 'di', 've', 'sal', 'ten', 'dé'}


def pool(lang):
    ok, ok2, safe = answers(lang, 'ok-'), answers(lang, 'ok2-'), {}
    for f in P.glob.glob(f'{P.OUT}/common5/{lang}-safe-*.json'):
        for k, v in json.load(open(f)).items():
            try: safe.setdefault(k.strip().lower(), []).append(int(v))
            except (TypeError, ValueError): safe.setdefault(k.strip().lower(), []).append(P.DROP_AT)
    bad = block(lang)
    keep = [w for w in site_pool(lang) if P.zipf(w, lang) >= FLOOR]
    # New words need a yes from both reviewers and a safety answer from both models, all under DROP_AT.
    keep += [w for w in new_words(lang) if str(ok.get(w)) == '1' and str(ok2.get(w)) == '1' and not clitic(w, lang)
             and len(safe.get(w, [])) == 2 and max(safe[w]) < P.DROP_AT]
    return sorted(w for w in set(keep) if w not in bad and not P.stripped(w, lang))


def build():
    report = {}
    for lang in P.LANGS:
        ws = pool(lang)
        for i in range(len(ws) - 1, 0, -1):   # cosmetic shuffle; gen.js draws uniformly anyway
            j = secrets.randbelow(i + 1); ws[i], ws[j] = ws[j], ws[i]
        path = f'../../site/words-{lang}.js'
        src = open(path).read()
        body = ''.join(' '.join(ws[j:j + 20]) + '\n' for j in range(0, len(ws), 20))
        src, n = re.subn(r'\n  5: `[^`]*`', '\n  5: `\n' + body.replace('\\', '') + '`', src)
        assert n == 1, path
        open(path, 'w').write(src)
        report[lang] = {'5-letter words': len(ws), 'bits 3 words + digit': round(math.log2(10 * len(ws) ** 3), 1)}
    print(json.dumps(report, indent=1))


if __name__ == '__main__':
    {'review': review, 'build': build}[sys.argv[1]]()
