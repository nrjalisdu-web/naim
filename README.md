# GM Naimur Rahman — Teacher Portfolio

ভবিষ্যৎ প্রাথমিক শিক্ষকের dynamic, responsive portfolio website.
Plain HTML/CSS/JS — কোনো build step নেই, তাই Vercel-এ সরাসরি চলে।

## Vercel-এ launch করা (সবচেয়ে সহজ উপায়)
1. https://vercel.com এ গিয়ে login করুন।
2. "Add New → Project" চাপুন।
3. হয় এই ফোল্ডারটা GitHub repo-তে তুলে import করুন,
   অথবা কম্পিউটারে Vercel CLI দিয়ে এই ফোল্ডার থেকে চালান: `vercel --prod`
4. Framework Preset: **Other** রাখুন। Build Command ফাঁকা রাখুন।

## নিজে update করা
- লেখা বদলাতে: `index.html` খুলে বাংলা লেখাগুলো বদলে আবার deploy করুন।
- ছবি বদলাতে: `photos/` ফোল্ডারে একই নামে নতুন ছবি রাখুন
  (hero.jpg = মূল ছবি, বাকিগুলো gallery)।
- রঙ বদলাতে: `style.css`-এর একদম উপরের `--green`, `--gold` মান বদলান।
- ব্লগ লেখা: সাইটের "ব্লগ" অংশ থেকে সরাসরি লিখুন — লেখা আপনার ব্রাউজারে
  থাকে। অন্য ডিভাইসে নিতে "ব্যাকআপ নিন" দিয়ে ফাইল নামিয়ে সেখানে
  "ব্যাকআপ ফিরিয়ে আনুন" করুন। স্থায়ী/সবার জন্য প্রকাশিত ব্লগ চাইলে
  পরে একটি ছোট backend (যেমন Supabase/Firebase) যোগ করা যাবে।

## যা যা আছে
- Animated hero (typing effect, ভাসমান কার্ড, 3D tilt ছবি)
- তিন প্রজন্মের শিক্ষক পরিবারের গল্প + শিক্ষাজীবনের timeline
- প্লেটো-ভিত্তিক শিক্ষাদর্শন, ছবির gallery (lightbox সহ)
- নিজে লেখার ব্লগ (backup/restore সহ)
- প্রাথমিক শিক্ষা অধিদপ্তর (DPE), IPEMIS, myGov-সহ সরকারি সেবার লিংক
- বাংলাদেশ এক্সপ্লোরার: ৮ বিভাগের ৬৪ জেলা খোঁজা যায়
- মোবাইল, ট্যাবলেট ও পিসি — সব স্ক্রিনের জন্য responsive

## v2 আপডেট (২৬ ডিসেম্বর ২০২৬)
- **বাগ ফিক্স:** ছবির lightbox-এর গাঢ় আবরণ পুরো পেজ ঢেকে রাখত, ✕ চাপলেও যেত না — ঠিক করা হয়েছে।
- **আলাদা পেজ:** `index.html` (হোম), `bangladesh.html` (বাংলাদেশের তথ্য),
  `links.html` (সরকারি সেবা ও সোশ্যাল লিংক), `blog.html` (ব্লগ)।
- **Favicon:** `favicon.svg` + `favicon-32.png` + `apple-touch-icon.png`।
- **Background গান:** YouTube গান পেজে ঢুকলেই বাজবে, নিচে-বামে ON/OFF switch।
  ব্রাউজার শব্দসহ autoplay আটকালে প্রথম ট্যাপ/ক্লিকেই শুরু হবে। পছন্দ মনে থাকে।
  গান বদলাতে `app.js`-এ `VIDEO_ID` বদলান।
- Vercel-এ আগের মতোই: Framework **Other**, build command ফাঁকা।
