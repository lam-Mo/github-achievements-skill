<div align="center">

<img src="assets/banner.svg" alt="GitHub Achievements Skill" width="100%" />

# GitHub Achievements Skill

**سكيل للذكاء الاصطناعي يراجع إنجازاتك على GitHub ويبني خطة صادقة خطوة بخطوة للحصول عليها — من غير نجوم وهمية، ولا سبام، ولا بوتات.**

[English](README.md) · [العربية](README.ar.md) · [مرجع الإنجازات](docs/achievements.md) · [خطة 30 يوم](docs/playbook.md) · [دليل النشر](docs/launch-kit.md) · [الأسئلة الشائعة](docs/faq.md)

</div>

---

## الفكرة

إنجازات GitHub (Achievements) مفيدة وممتعة، لكن معظم الأدلة إما ناقصة أو بتعلّمك تغش: نجوم مقابل نجوم، أو فتح Pull Requests سبام، أو حسابات وهمية. ده بيضر السمعة وممكن يعرض حسابك للقيود.

الريبو ده بياخد الاتجاه المعاكس: **سكيل (Agent Skill) للذكاء الاصطناعي يساعدك تكسب الإنجازات بطريقة حقيقية** — يراجع ملفك، يوضّح الفرق للنقاط التالية، ويحوّله لخطة قصيرة واقعية.

> **مش تابع لـ GitHub رسميًا.** شروط الإنجازات وتوفرها ممكن تتغير. دائمًا راجع حسابك.

---

## بيعمل إيه؟

| | |
|---|---|
| 🔍 **مراجعة الحساب** | يقرأ الريبوهات العامة، النجوم، والـ Pull Requests المدمجة ويطابقها مع المستويات. |
| 📊 **عرض التقدم الحقيقي** | `7 / 16 نجمة لـ Starstruck`، `16 / 128 PR لـ Pull Shark Silver` ... |
| 🗺️ **خطة صادقة** | 1–3 خطوات مناسبة للغتك ووقتك، مش قائمة عامة. |
| 🛡️ **يرفض الغش** | مفيش نجوم وهمية، ولا تبادل نجوم، ولا سبام، ولا حسابات بديلة. |

يشتغل مع **Claude Code** و **Cursor** و **Codex** و **Gemini CLI** وأي أداة تقرأ ملف `SKILL.md`.

---

## التثبيت

### Claude Code (Plugins Marketplace)

```bash
/plugin marketplace add Iam-Moe/github-achievements-skill
/plugin install github-achievements@github-achievements
```

وبعدين اطلب:

```text
Audit my GitHub achievements and give me a 30-day honest plan.
```

### أي وكيل ذكاء اصطناعي (نسخ السكيل)

```bash
git clone https://github.com/Iam-Moe/github-achievements-skill.git
cp -r github-achievements-skill/plugins/github-achievements/skills/github-achievements ~/.claude/skills/
```

أو وجّه الوكيل مباشرة لملف:

```text
plugins/github-achievements/skills/github-achievements/SKILL.md
```

### أداة الفحص من الطرفية (بدون وكيل)

```bash
git clone https://github.com/Iam-Moe/github-achievements-skill.git
cd github-achievements-skill
node scripts/audit.mjs your-username
```

اختياري: اضبط `GITHUB_TOKEN` لرفع حد الطلبات ولضم الـ Pull Requests الخاصة.

```bash
GITHUB_TOKEN=ghp_xxx node scripts/audit.mjs your-username --json
```

> لا تطبع التوكن أو ترفعه للمستودع. استخدم توكن قراءة فقط وألغِه لو اتسرب.

---

## أمثلة سريعة

```bash
node scripts/audit.mjs Iam-Moe
node scripts/audit.mjs Iam-Moe --json > audit.json
```

مثال الناتج:

```text
GitHub Achievements Audit — @Iam-Moe (bmo)
https://github.com/Iam-Moe
Repositories scanned: 7 · Total stars: 2 · Best repo: Bemora.lol (1★)

AUTOMATED PROGRESS
  Starstruck   no tier yet (1 star) · next Default at 16 (15 to go)
  Pull Shark   Default x1 (6 merged PRs) · next Bronze at 16 (10 to go)

MANUAL CHECKS
  https://github.com/Iam-Moe?tab=achievements
  - Pair Extraordinaire, Galaxy Brain, Quickdraw, YOLO, Public Sponsor, Finishing Touch
  - Heart On Your Sleeve, Open Sourcerer (switched off)
  - Arctic Code Vault, Mars 2020 (retired)
```

> من غير `GITHUB_TOKEN` بيتم عد الـ Pull Requests العامة فقط؛ لو حسابك بيعد مساهمات خاصة ممكن يظهر مستوى أعلى على البروفايل.

---

## الإنجازات المتاحة حاليًا

المستويات: **Default ×1** · **Bronze ×2** · **Silver ×3** · **Gold ×4**

| الإنجاز | الشارة | المستويات | إزاي يتحقق |
|---|---|---|---|
| **Starstruck** | <img src="assets/badges/starstruck-default.png" width="56" alt="Starstruck"> | 16 · 128 · 512 · 4096 نجمة | ريبو تملكه يجمع نجوم. |
| **Pull Shark** | <img src="assets/badges/pull-shark-default.png" width="56" alt="Pull Shark"> | 2 · 16 · 128 · 1024 PR مدمج | Pull Requests تفتحها ويتم دمجها. |
| **Pair Extraordinaire** | <img src="assets/badges/pair-extraordinaire-default.png" width="56" alt="Pair Extraordinaire"> | 1 · 10 · 24 · 48 | Co-authored commits داخل PR مدمج. |
| **Galaxy Brain** | <img src="assets/badges/galaxy-brain-default.png" width="56" alt="Galaxy Brain"> | 2 · 8 · 16 · 32 إجابة مقبولة | إجاباتك في GitHub Discussions Q&A يتم قبولها. |
| **Quickdraw** | <img src="assets/badges/quickdraw-default.png" width="56" alt="Quickdraw"> | — | تغلق Issue أو PR خلال 5 دقائق من فتحه. |
| **YOLO** | <img src="assets/badges/yolo-default.png" width="56" alt="YOLO"> | — | تدمج PR بدون مراجعة. |
| **Public Sponsor** | <img src="assets/badges/public-sponsor-default.png" width="56" alt="Public Sponsor"> | — | رعاية علنية عبر GitHub Sponsors. |
| **Finishing Touch** | <img src="assets/badges/finishing-touch-default.png" width="56" alt="Finishing Touch"> | 1 · 4 · 16 · 32 | PRs تتحسن بها جودة واجهة GitHub ويتم دمجها. |

### غير متاحة حاليًا

| الإنجاز | الحالة | ملاحظات |
|---|---|---|
| Heart On Your Sleeve | متوقف | كان تفاعل ❤️؛ الحسابات الحالية تحتفظ به فقط. |
| Open Sourcerer | متوقف | كان PRs مدمجة في عدة ريبوهات؛ لم يعد يُمنح. |
| Arctic Code Vault Contributor | متقاعد | مرتبط بأرشيف 2020. |
| Mars 2020 Contributor | متقاعد | مرتبط بمهمة ناسا Mars 2020. |
| Proxima Pioneer / Staffshipper / Staffuser | موظفو GitHub فقط | شارات داخلية. |

التفاصيل والمستويات وصور الشارات: **[docs/achievements.md](docs/achievements.md)**.

---

## القواعد الصادقة

1. **مفيش نجوم وهمية.** شراء أو تبادل النجوم أو الحسابات البديلة نشاط غير أصيل وممكن يضر حسابك.
2. **مفيش سبام PRs/Issues.** أصحاب المشاريع بيلاحظوا ده، وبيرفضوه.
3. **مفيش إجابات بحسابات بديلة.** Galaxy Brain محتاج إجابات مفيدة حقيقية.
4. **مفيش Co-author وهمي.** أضف `Co-authored-by:` فقط لشخص شارك فعلًا.
5. **احترم أصحاب المشاريع.** اقرأ `CONTRIBUTING.md`، خلي التغيير صغير، ورد على المراجعة.
6. **أفصح عن استخدام الذكاء الاصطناعي** لو المشروع يطلب ذلك.

السكيل بيرفض طلبات مزارع النجوم، فتح PRs بالجملة، أو أي تفاعل غير حقيقي.

---

## Starstruck: الطريق الحقيقي لـ 16 نجمة

1. اعمل أداة صغيرة تحل مشكلة حقيقية عندك.
2. اكتب README فيه جملة تعريف واضحة، صورة/GIF، وخطوات تشغيل نسخ ولصق.
3. أضف Topics و License مناسبين.
4. شارك في مجتمعات تسمح بالتعريف بمشروعك، والتزم بقواعدها.
5. حدّث المشروع واستمر في الرد على الملاحظات.

> 16 نجمة حقيقية ممكنة لأي أداة مفيدة فعلًا. 16 نجمة مشتراة = مشكلة.

مسودات جاهزة للنشر على X وLinkedIn وReddit وHacker News وDev.to في **[docs/launch-kit.md](docs/launch-kit.md)**.

---

## التشغيل والفحص

- السكربت بيستخدم GitHub REST API العام فقط، بدون أي مكتبات خارجية.
- بيحسب **Starstruck** (أعلى نجوم على ريبو تملكه) و **Pull Shark** (عدد الـ PRs المدمجة).
- الباقي بيظهر كفحص يدوي لأن الـ API العام مش بيوفّر تفاصيل كافية (الإجابات المقبولة، المراجعات، الرعايات، تصنيف Finishing Touch).
- الفحص للقراءة فقط: لا ينشئ Issues أو PRs أو نجوم ولا يعدّل أي شيء.

```bash
npm run check
node scripts/audit.mjs <username>
node scripts/audit.mjs <username> --json
```

---

## الأسئلة الشائعة

**هل ده مسموح؟**  
أيوه. مراجعة حسابك والتخطيط لمساهمات حقيقية نشاط طبيعي. السكيل يرفض الغش.

**هل هتعرض حسابي للخطر؟**  
مش بسبب السكيل. الخطر من السبام والنجوم الوهمية والنشاط غير الأصيل، وده السكيل مش بيساعد فيه.

**ليه مش بيتم فتح PRs تلقائيًا؟**  
لأن الـ PRs الآلية منخفضة الجودة بتضيع وقت أصحاب المشاريع وممكن تخالف قواعدهم. السكيل يساعدك تلاقي تغيير واحد كويس وتقدمه بشكل صحيح.

**إنجازي مش ظاهر؟**  
ممكن يتأخر ساعات أو أيام. راجع تبويب الإنجازات واختر صفحة التفاصيل.

**عملت إيه عشان أعرف الإنجازات المقفولة؟**  
Heart On Your Sleeve و Open Sourcerer متوقفين، و Arctic Code Vault و Mars 2020 متقاعدين، و Proxima لموظفي GitHub فقط.

المزيد: **[docs/faq.md](docs/faq.md)**.

---

## المساهمة

المساهمات مرحّب بها — تصحيحات للمستويات، ترجمات، وتحسينات للفحص. اقرأ [CONTRIBUTING.md](CONTRIBUTING.md).

---

## الترخيص

[MIT](LICENSE) © 2026 Iam-Moe

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=Iam-Moe/github-achievements-skill&type=Date)](https://star-history.com/#Iam-Moe/github-achievements-skill&Date)

</div>
