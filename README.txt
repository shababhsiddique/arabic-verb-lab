Arabic Verb Lab PWA
Upload the contents of this folder to the root of an HTTPS static hosting site (e.g. Cloudflare Pages / GitHub Pages). No build command required.

ফোল্ডারের গঠন (অ্যাপ/APK-এর জন্য প্রস্তুত):
  index.html          মূল অ্যাপ (ছবি ও ফন্ট ছাড়া, ~৩ MB)
  bidaya/index.html   «ছবি দেখে আরবি শিখি» অংশ
  img/verbs/          ফে'লের ছবি
  img/book/           «ছবি দেখে আরবি শিখি»-র ছবি
  fonts/              ফন্ট
  sw.js               প্রথমবার খোলার পর সব ফাইল ফোনে জমা রাখে (অফলাইনে চলে)
  offline.html        সব-একসাথে একক ফাইল (ব্যাকআপ; ইন্টারনেট ছাড়া সরাসরি খোলা যায়)
Capacitor/Cordova দিয়ে APK বানালে পুরো ফোল্ডারটি www/ হিসেবে দিন।
Open online and wait for initial caching; reopen and test in airplane mode. Updates take effect after closing all app tabs and reopening.
