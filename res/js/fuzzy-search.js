// Shared fuzzy + synonym + kana-insensitive search engine for Otsumami Musical
(function (global) {
    const CATEGORY_SYNONYMS = [
        {
            triggers: ['ディズニー', 'disney'],
            targets: ['ディズニー', 'disney', 'アラジン', 'aladdin', 'アナと雪の女王', 'アナ雪', 'frozen', 'ヘラクレス', 'hercules', 'ライオンキング', 'lionking', 'モアナ', 'moana', 'リトルマーメイド', 'littlemermaid', 'モンスターズインク', 'ラプンツェル', 'tangled', 'メリーポピンズ', 'marypoppins', 'スパカリ', 'ハイスクールミュージカル', 'highschoolmusical', '魔法にかけられて', 'ハーモニーインカラー', 'ハモカラ', 'フレンジー', 'frenzy', 'ヴィランズ', 'ミラベル', 'プリンセスと魔法のキス', 'リメンバーミー', 'ノートルダムの鐘']
        }
    ];

    const SYNONYM_GROUPS = [
        ['アラジン', 'aladdin', 'arabiannights', '行こうよどこまでも', 'millionmilesaway'],
        ['シカゴ', 'chicago', 'nowadays', 'roxie', 'cellblocktango', 'reachforthegun'],
        ['ウィキッド', 'wicked', 'popular', 'oneshortday', 'wizardandi'],
        ['グレイテストショーマン', 'ショーマン', 'greatestshowman', 'showman', 'thisisme', 'fromnowon', 'comealive', 'rewritethestars', 'greatestshow'],
        ['ハズビン', 'ハズビンホテル', 'hazbin', 'hazbinhotel', 'poison', 'loserbaby', 'gravity', 'readyforthis'],
        ['ハリポタ', 'ハリーポッター', 'harrypotter', '呪いの子', 'hogwarts', 'wanddance'],
        ['アナ雪', 'アナと雪の女王', 'frozen', '扉開けて', 'イントゥジアンノウン'],
        ['ヘラクレス', 'hercules', 'zerotohero', '恋してる'],
        ['ララランド', 'lalaland', 'someoneinthecrowd'],
        ['シックス', 'six', 'megasix', 'exwives'],
        ['ジブリ', 'ghibli'],
        ['エリザベート', 'elisabeth', '皇后の務め', '我ら息絶えし者ども'],
        ['オペラ座', 'オペラ座の怪人', 'phantom', 'pointofnoreturn'],
        ['デスノート', 'deathnote', '残酷な夢'],
        ['キンキーブーツ', 'kinkyboots', 'landoflola'],
        ['レント', 'rent', 'takemeorleaveme'],
        ['キャッツ', 'cats', 'mungojerrie'],
        ['マンマミーア', 'mammamia', 'ダンシングクイーン', 'dancingqueen'],
        ['チャーリー', 'charlie', 'chocolatefactory', 'queenofpop', 'goldenticket', 'ウォンカ'],
        ['ミーンガールズ', 'meangirls', 'apexpredator'],
        ['シスターアクト', 'sisteract', '天使にラブソングを'],
        ['ボニー', 'bonnie', 'bonnieclyde', 'worldwillrememberus'],
        ['ロボットインザガーデン', 'ラストリゾート', 'freefree'],
        ['ゴーストアンドレディ', 'ゴースト＆レディ', '偽善者と呼ばれても', '俺は違う'],
        ['ディアエヴァンハンセン', 'dearevanhansen', 'sincerelyme'],
        ['バックトゥザフューチャー', 'backtothefuture', 'bttf', 'itsonly'],
        ['カムフロムアウェイ', 'comefromaway', 'welcometotherock'],
        ['コーラスライン', 'chorusline', 'ナッシング'],
        ['ヒプマイ', 'ヒプノシスマイク', 'queenssanctuary', 'queensprecepts'],
        ['踊ってみた', 'dance', 'ダンス', 'newkawaii', 'bluejeans', 'frenzy', '革命のdancingnight', '革命のdancinnight', 'addiction', 'エミリー'],
        ['カラオケ', 'karaoke'],
        ['ワークショップ', 'ws', 'workshop', 'ボイトレ'],
        ['合唱', 'chorus', '方舟', '言葉にすれば'],
        ['限定公開', 'private']
    ];

    function normalizeText(str) {
        return String(str || '')
            .normalize('NFKC')
            .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
            .toLowerCase()
            .replace(/[\s・･・\-_'"「」『』【】()（）!！?？~〜,、.。&＆/／]/g, '');
    }

    const NORMALIZED_CATEGORIES = CATEGORY_SYNONYMS.map(c => ({
        triggers: c.triggers.map(normalizeText),
        targets: c.targets.map(normalizeText)
    }));
    const NORMALIZED_GROUPS = SYNONYM_GROUPS.map(g => g.map(normalizeText));

    function levenshteinBounded(a, b, maxDist) {
        const la = a.length, lb = b.length;
        if (Math.abs(la - lb) > maxDist) return maxDist + 1;
        let prev = new Array(lb + 1);
        let curr = new Array(lb + 1);
        for (let j = 0; j <= lb; j++) prev[j] = j;
        for (let i = 1; i <= la; i++) {
            curr[0] = i;
            let rowMin = i;
            const ca = a.charCodeAt(i - 1);
            for (let j = 1; j <= lb; j++) {
                const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
                const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
                curr[j] = val;
                if (val < rowMin) rowMin = val;
            }
            if (rowMin > maxDist) return maxDist + 1;
            const tmp = prev; prev = curr; curr = tmp;
        }
        return prev[lb];
    }

    function fuzzyContains(haystack, needle) {
        if (!needle) return true;
        if (haystack.includes(needle)) return true;
        if (/\d/.test(needle)) return false;
        const len = needle.length;
        if (len < 3) return false;
        const maxDist = len >= 7 ? 2 : 1;
        if (haystack.length < len - maxDist) return false;
        const minW = Math.max(2, len - maxDist);
        const maxW = Math.min(haystack.length, len + maxDist);
        for (let w = minW; w <= maxW; w++) {
            for (let i = 0; i <= haystack.length - w; i++) {
                if (levenshteinBounded(haystack.slice(i, i + w), needle, maxDist) <= maxDist) {
                    return true;
                }
            }
        }
        return false;
    }

    function expandSynonyms(normToken) {
        const alts = new Set([normToken]);
        if (normToken.length < 2) return [...alts];
        for (const cat of NORMALIZED_CATEGORIES) {
            if (cat.triggers.some(t => t === normToken || (normToken.length >= 3 && (t.includes(normToken) || normToken.includes(t))))) {
                cat.targets.forEach(t => alts.add(t));
            }
        }
        for (const group of NORMALIZED_GROUPS) {
            const matched = group.some(term =>
                term === normToken ||
                (normToken.length >= 3 && (term.includes(normToken) || normToken.includes(term)))
            );
            if (matched) {
                group.forEach(t => alts.add(t));
            }
        }
        return [...alts];
    }

    function fuzzyMatchText(rawHaystack, rawQuery) {
        const trimmed = String(rawQuery || '').trim();
        if (!trimmed) return true;
        const haystack = normalizeText(rawHaystack);
        const tokens = trimmed.split(/[\s　]+/).map(normalizeText).filter(Boolean);
        if (!tokens.length) return true;

        return tokens.every(tok => {
            if (haystack.includes(tok)) return true;
            const alts = expandSynonyms(tok);
            if (alts.some(alt => haystack.includes(alt))) return true;
            return fuzzyContains(haystack, tok);
        });
    }

    global.OtsumamiSearch = {
        normalizeText,
        fuzzyMatchText
    };
})(window);
