# MidoLab · Solana Basics

## إيه الفرق بين إصدار العملات ونقلها؟

لو أصدرت ١٠٠ وحدة وبعتّ ٢٥ لصاحبك، هيفضل معاك ٧٥ وهيبقى معاه ٢٥. إجمالي الوحدات لسه ١٠٠. التمرين الأول بيحاكي الفكرة دي بأرقام صحيحة. التمرين التاني بيقرأ إصدار برنامج خادم سولانا.

| الخطوة | ميدو | صديقه | إجمالي الوحدات |
| --- | ---: | ---: | ---: |
| قبل الإصدار | 0 | 0 | 0 |
| إصدار ١٠٠ وحدة | 100 | 0 | 100 |
| نقل ٢٥ وحدة | 75 | 25 | 100 |

### جرّب بنفسك

1. افتح [Solana Playground](https://playground.solana.com/) وأنشئ مشروع **TypeScript Client** على **Devnet**.
2. أنشئ ملفًا باسم `practice.ts` داخل مجلد `client` وانسخ فيه [كود المحاكاة](client/practice.ts).
3. افتح التيرمنال من رمز `>_` وشغّل الأمر التالي.

```sh
run client/practice.ts
```

هتشوف النتيجة دي.

```text
SIMULATION ONLY | No wallet | No SOL
1. Mint 100 | Mido 100 | Friend 0
2. Send 25 | Mido 75 | Friend 25
3. Total supply 100 | Unchanged after transfer
```

غيّر قيمة `sent` وشغّل الملف مرة تانية. كل تشغيل بيبدأ من ١٠٠ وحدة.

| جرّب تبعت | المتوقع |
| ---: | --- |
| 0 | هيفضل مع ميدو ١٠٠ |
| 100 | الرصيد كله هينتقل لصديقه |
| 101 | البرنامج هيرفض لأن المبلغ أكبر من الرصيد |
| -1 أو 2.5 | البرنامج هيرفض لأن التمرين يقبل أعداد صحيحة غير سالبة فقط |

### اتصال للقراءة فقط

ملف [client.ts](client/client.ts) بيستخدم الاتصال الموجود في Playground لقراءة إصدار برنامج الخادم. شغّله بعد التأكد إن الشبكة المختارة هي **Devnet**.

```sh
run client/client.ts
```

رقم الإصدار ممكن يتغير. ظهوره معناه إن الخادم ردّ على الطلب. اتأكد من اسم الشبكة من إعدادات المشروع.

المثالين ما بيحتاجوش رصيد أو مفاتيح خاصة، وما بيوقّعوش معاملات. المحاكاة مش بتنشئ توكن على الشبكة، والأرقام فيها مالهاش قيمة مالية.

## English

The first exercise models minting and transferring whole units. A transfer changes the two balances while preserving their sum. The second reads the Solana node software version using the Playground client. Neither exercise signs a transaction or needs a funded wallet.

[Solana token concepts](https://solana.com/docs/tokens) · [Solana clusters](https://solana.com/developers/docs/references/clusters)
