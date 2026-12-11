/* =====================================================
   Agri Cloud — Shared Multi-Language (EN / ML / HI)
   ===================================================== */
(function initAgriI18n() {
  const LANG_KEY = 'agri_lang';
  const SUPPORTED = ['en', 'ml', 'hi'];

  const TRANSLATIONS = {
    en: {
      // Shared / Nav
      'nav.solutions': 'Solutions',
      'nav.how': 'How It Works',
      'nav.crops': 'Crop Monitor',
      'nav.weather': 'Weather',
      'nav.pricing': 'Plans',
      'nav.about': 'About',
      'nav.login': 'Farm Login',
      'nav.start': 'Get Started',

      // index.html — Hero & Core Sections
      'idx.hero.badge_prefix': 'Trusted by',
      'idx.hero.badge_suffix': '+ farms across India',
      'idx.hero.title': 'Smart Farming\nfor the Next\nGeneration',
      'idx.hero.sub': 'Real-time crop monitoring, soil analytics, satellite imaging, and IoT-powered farm management — all in one platform built for modern Indian agriculture.',
      'idx.hero.cta1': 'Access Your Farm Dashboard',
      'idx.hero.cta2': 'Explore Solutions ↓',
      'idx.hero.stat1': 'Crop Yield Accuracy',
      'idx.hero.stat2': 'Active Farms',
      'idx.hero.stat3': 'Farmer Savings',
      'idx.card.title': 'Live Farm Status — Tiruvalla',
      'idx.card.temp': 'Temperature',
      'idx.card.humid': 'Humidity',
      'idx.card.soil': 'Soil Moisture',
      'idx.card.light': 'Light Intensity',
      'idx.card.alert': 'Irrigation recommended — Field 3 moisture below threshold',

      'idx.sol.tag': 'OUR PLATFORM',
      'idx.sol.h': 'Complete Farm Management Suite',
      'idx.sol.p': 'Everything you need to run a modern, data-driven farm operation across India',
      'idx.how.tag': 'HOW IT WORKS',
      'idx.how.h': 'Up and Running in 3 Steps',
      'idx.how.p': 'From installation to insights in less than 48 hours',
      'idx.step1.h': 'Install Sensors',
      'idx.step2.h': 'Connect Your Farm',
      'idx.step3.h': 'Grow Smarter',
      'idx.crop.tag': 'LIVE DATA',
      'idx.crop.h': 'Real-Time Crop Monitor',
      'idx.crop.p': 'Live sensor data from our network across Kerala',
      'idx.wx.tag': 'FORECAST',
      'idx.wx.h': '5-Day Farm Weather Forecast',
      'idx.mkt.tag': 'MARKET INTELLIGENCE',
      'idx.mkt.h': 'Live Commodity Prices',
      'idx.roi.tag': 'ROI & PRICING',
      'idx.roi.h': 'Estimate Your Farm Savings',
      'idx.roi.area': 'Farm Area',
      'idx.roi.crop': 'Primary Crop',
      'idx.roi.water': 'Est. Water Saved / Yr',
      'idx.roi.gain': 'Projected Net Gain',
      'idx.roi.tier': 'Recommended Tier',
      'idx.abt.tag': 'ABOUT US',
      'idx.abt.h': 'Built by Farmers, Powered by Technology',
      'idx.faq.tag': 'FAQ',
      'idx.faq.h': 'Common Questions',
      'idx.reg.h': 'Start Monitoring Your Farm Today',
      'idx.reg.p': 'Join 3,200+ farmers already using Agri Cloud. Free 30-day trial. No credit card required.',
      'idx.reg.name': 'Your Name',
      'idx.reg.phone': 'Phone Number',
      'idx.reg.loc': 'District / Village',
      'idx.reg.btn': 'Get Free Trial →',

      // login.html
      'log.status': 'SYSTEM ONLINE',
      'log.home': '← HOME',
      'log.sub': 'SMART FARM MANAGEMENT SYSTEM',
      'log.hdr': 'SECURE ACCESS TERMINAL',
      'log.uid': 'Farm ID / User ID',
      'log.uid_ph': 'ENTER FARM ID OR USER ID',
      'log.key': 'Access Key',
      'log.keep': 'KEEP SESSION ACTIVE',
      'log.forgot': 'FORGOT KEY?',
      'log.btn': '▶ AUTHENTICATE ACCESS',
      'log.err': '⛔ CREDENTIAL MISMATCH — ACCESS DENIED',
      'log.demo': 'QUICK DEMO ACCOUNTS & TRAP TESTS',

      // farm-details.html
      'fd.sec.overview': 'OVERVIEW',
      'fd.sec.mgmt': 'MANAGEMENT',
      'fd.sec.intel': 'INTELLIGENCE',
      'fd.sec.sys': 'SYSTEM',
      'fd.nav.overview': 'Farm Dashboard',
      'fd.nav.crops': 'Crop Details',
      'fd.nav.sensors': 'IoT Sensors',
      'fd.nav.irrigation': 'Irrigation Control',
      'fd.nav.satellite': 'Satellite Maps',
      'fd.nav.soil': 'Soil Reports',
      'fd.nav.pest': 'Pest & Disease',
      'fd.nav.inventory': 'Inventory',
      'fd.nav.market': 'Market Prices',
      'fd.nav.weather': 'Weather',
      'fd.nav.ai': 'AI Advisor',
      'fd.nav.logs': 'Activity Logs',
      'fd.nav.settings': 'Settings',
      'fd.ov.health': 'Health Score',
      'fd.ov.water': 'Water Usage Today',
      'fd.ov.crops': 'Active Crops',
      'fd.ov.yield': 'Est. Harvest Value',
      'fd.sat.h': 'NDVI Map — Full Farm',
      'fd.sat.ndvi': 'NDVI Health',
      'fd.sat.ndwi': 'NDWI Moisture',
      'fd.sat.stress': 'Stress Alerts',
      'fd.sat.sensors': 'Sensors',
      'fd.ai.h': 'AI Farm Advisor',
      'fd.ai.sub': 'Powered by Agri Cloud ML · Trained on 5M+ Indian farm data points',
      'fd.ai.ask': 'Ask →',
      'fd.ai.clear': 'Clear',
      'fd.ai.ph': 'Ask about any plot (F1–F8), NDVI, stock item, pest, or market rate...',
      'fd.crops.h': 'Crop Details',
      'fd.crops.ledger_h': 'Seasonal Expense & Net Profit Ledger',
      'fd.crops.season_pdf': 'Season PDF',
      'fd.crops.add_btn': '+ Add Entry',
      'fd.soil.h': 'Soil Reports',
      'fd.soil.calc_h': 'Fertilizer Dosage & Stock-Gap Calculator',
      'fd.soil.calc_btn': 'Recalculate',
      'fd.pest.h': 'Pest & Disease Monitor',
      'fd.pest.sub': 'AI-powered detection via leaf image analysis and sensor data',
      'fd.pest.scan_h': 'Leaf Image Disease Scanner (Client-Side)',
      'fd.pest.scan_btn': 'Analyze Leaf',
      'fd.pest.ask_ai': 'Ask AI Treatment',
      'fd.inv.h': 'Farm Inventory',
      'fd.inv.sub': 'Seeds, fertilizers, pesticides and equipment stock levels',
      'idx.net.online': 'Online Sync',
      'idx.net.offline': 'Offline Cache',
      'fd.crops.cal_h': 'Seasonal Crop Calendar (Kharif / Rabi / Zaid)',
      'fd.ai.mic': 'Voice',
      'fd.ai.tts': 'Read',
      'fd.set.backup_h': 'Workspace Backup & Restore (Offline JSON)'
    },
    ml: {
      // Shared / Nav
      'nav.solutions': 'പരിഹാരങ്ങൾ',
      'nav.how': 'പ്രവർത്തനം',
      'nav.crops': 'വിള നിരീക്ഷണം',
      'nav.weather': 'കാലാവസ്ഥ',
      'nav.pricing': 'പ്ലാനുകൾ',
      'nav.about': 'ഞങ്ങളെക്കുറിച്ച്',
      'nav.login': 'ഫാം ലോഗിൻ',
      'nav.start': 'ആരംഭിക്കുക',

      // index.html — Hero & Core Sections
      'idx.hero.badge_prefix': 'ഇന്ത്യയിലുടനീളം',
      'idx.hero.badge_suffix': '+ കർഷകർ വിശ്വസിക്കുന്നു',
      'idx.hero.title': 'അടുത്ത തലമുറയ്ക്കായി\nസ്മാർട്ട് കൃഷി',
      'idx.hero.sub': 'തത്സമയ വിള നിരീക്ഷണം, മണ്ണ് വിശകലനം, ഉപഗ്രഹ ചിത്രങ്ങൾ, IoT ഫാം മാനേജ്മെന്റ് — ആധുനിക ഇന്ത്യൻ കൃഷിക്കായി ഒരു ഏകീകൃത പ്ലാറ്റ്‌ഫോം.',
      'idx.hero.cta1': 'ഫാം ഡാഷ്‌ബോർഡ് തുറക്കുക',
      'idx.hero.cta2': 'പരിഹാരങ്ങൾ കാണുക ↓',
      'idx.hero.stat1': 'വിളവ് കൃത്യത',
      'idx.hero.stat2': 'സജീവ ഫാമുകൾ',
      'idx.hero.stat3': 'കർഷക ലാഭം',
      'idx.card.title': 'തത്സമയ ഫാം നില — തിരുവല്ല',
      'idx.card.temp': 'താപനില',
      'idx.card.humid': 'ഈർപ്പം',
      'idx.card.soil': 'മണ്ണിലെ ഈർപ്പം',
      'idx.card.light': 'പ്രകാശ തീവ്രത',
      'idx.card.alert': 'നന ആവശ്യമാണ് — ഫീൽഡ് 3 ഈർപ്പം പരിധിക്ക് താഴെയാണ്',

      'idx.sol.tag': 'ഞങ്ങളുടെ പ്ലാറ്റ്‌ഫോം',
      'idx.sol.h': 'സമ്പൂർണ്ണ ഫാം മാനേജ്മെന്റ് സ്യൂട്ട്',
      'idx.sol.p': 'ഇന്ത്യയിലുടനീളം ഡാറ്റാധിഷ്ഠിത കൃഷി നടത്താൻ വേണ്ടതെല്ലാം ഒരിടത്ത്',
      'idx.how.tag': 'പ്രവർത്തന രീതി',
      'idx.how.h': '3 ലളിതമായ ഘട്ടങ്ങളിൽ ആരംഭിക്കുക',
      'idx.how.p': '48 മണിക്കൂറിനുള്ളിൽ ഇൻസ്റ്റാളേഷൻ മുതൽ കൃത്യമായ വിവരങ്ങൾ വരെ',
      'idx.step1.h': 'സെൻസറുകൾ സ്ഥാപിക്കുക',
      'idx.step2.h': 'ഫാം ബന്ധിപ്പിക്കുക',
      'idx.step3.h': 'മികച്ച വിളവ് നേടുക',
      'idx.crop.tag': 'തത്സമയ ഡാറ്റ',
      'idx.crop.h': 'തത്സമയ വിള നിരീക്ഷണം',
      'idx.crop.p': 'കേരളത്തിലുടനീളമുള്ള ഞങ്ങളുടെ സെൻസർ നെറ്റ്‌വർക്കിൽ നിന്നുള്ള വിവരങ്ങൾ',
      'idx.wx.tag': 'പ്രവചനം',
      'idx.wx.h': '5-ദിവസത്തെ ഫാം കാലാവസ്ഥാ പ്രവചനം',
      'idx.mkt.tag': 'വിപണി വിവരങ്ങൾ',
      'idx.mkt.h': 'തത്സമയ കാർഷിക വിപണി വിലകൾ',
      'idx.roi.tag': 'ലാഭവും പ്ലാനുകളും',
      'idx.roi.h': 'നിങ്ങളുടെ ഫാം ലാഭം കണക്കാക്കുക',
      'idx.roi.area': 'കൃഷി വിസ്തീർണ്ണം',
      'idx.roi.crop': 'പ്രധാന വിള',
      'idx.roi.water': 'വാർഷിക ജല ലാഭം',
      'idx.roi.gain': 'പ്രതീക്ഷിത അധിക വരുമാനം',
      'idx.roi.tier': 'നിർദ്ദേശിച്ച പ്ലാൻ',
      'idx.abt.tag': 'ഞങ്ങളെക്കുറിച്ച്',
      'idx.abt.h': 'കർഷകർക്കായി, സാങ്കേതികവിദ്യയിലൂടെ',
      'idx.faq.tag': 'ചോദ്യോത്തരങ്ങൾ',
      'idx.faq.h': 'പൊതുവായ സംശയങ്ങൾ',
      'idx.reg.h': 'ഇന്ന് തന്നെ നിങ്ങളുടെ ഫാം നിരീക്ഷണം തുടങ്ങൂ',
      'idx.reg.p': '3,200+ കർഷകരോടൊപ്പം ചേരൂ. 30 ദിവസത്തെ സൗജന്യ ട്രയൽ. ക്രെഡിറ്റ് കാർഡ് ആവശ്യമില്ല.',
      'idx.reg.name': 'നിങ്ങളുടെ പേര്',
      'idx.reg.phone': 'ഫോൺ നമ്പർ',
      'idx.reg.loc': 'ജില്ല / ഗ്രാമം',
      'idx.reg.btn': 'സൗജന്യ ട്രയൽ നേടൂ →',

      // login.html
      'log.status': 'സിസ്റ്റം ഓൺലൈൻ',
      'log.home': '← ഹോം',
      'log.sub': 'സ്മാർട്ട് ഫാം മാനേജ്മെന്റ് സിസ്റ്റം',
      'log.hdr': 'സുരക്ഷിത ആക്സസ് ടെർമിനൽ',
      'log.uid': 'ഫാം ഐഡി / യൂസർ ഐഡി',
      'log.uid_ph': 'നിങ്ങളുടെ ഐഡി നൽകുക',
      'log.key': 'ആക്സസ് കീ (പാസ്‌വേഡ്)',
      'log.keep': 'സെഷൻ സജീവമാക്കുക',
      'log.forgot': 'പാസ്‌വേഡ് മറന്നോ?',
      'log.btn': '▶ ലോഗിൻ ചെയ്യുക',
      'log.err': '⛔ വിവരങ്ങൾ പൊരുത്തപ്പെടുന്നില്ല — പ്രവേശനം നിരസിച്ചു',
      'log.demo': 'ഡെമോ അക്കൗണ്ടുകളും ട്രാപ്പ് ടെസ്റ്റുകളും',

      // farm-details.html
      'fd.sec.overview': 'അവലോകനം',
      'fd.sec.mgmt': 'മാനേജ്മെന്റ്',
      'fd.sec.intel': 'വിവരങ്ങൾ',
      'fd.sec.sys': 'സിസ്റ്റം',
      'fd.nav.overview': 'ഫാം ഡാഷ്‌ബോർഡ്',
      'fd.nav.crops': 'വിള വിവരങ്ങൾ',
      'fd.nav.sensors': 'IoT സെൻസറുകൾ',
      'fd.nav.irrigation': 'ജലസേചന നിയന്ത്രണം',
      'fd.nav.satellite': 'ഉപഗ്രഹ ഭൂപടം',
      'fd.nav.soil': 'മണ്ണ് പരിശോധന',
      'fd.nav.pest': 'കീട-രോഗങ്ങൾ',
      'fd.nav.inventory': 'സ്റ്റോക്ക് വിവരങ്ങൾ',
      'fd.nav.market': 'വിപണി വില',
      'fd.nav.weather': 'കാലാവസ്ഥ',
      'fd.nav.ai': 'AI ഉപദേശകൻ',
      'fd.nav.logs': 'പ്രവർത്തന രേഖകൾ',
      'fd.nav.settings': 'ക്രമീകരണങ്ങൾ',
      'fd.ov.health': 'ആരോഗ്യ സ്കോർ',
      'fd.ov.water': 'ഇന്നത്തെ ജല ഉപയോഗം',
      'fd.ov.crops': 'സജീവ വിളകൾ',
      'fd.ov.yield': 'പ്രതീക്ഷിത വിളവ് മൂല്യം',
      'fd.sat.h': 'NDVI ഭൂപടം — മുഴുവൻ ഫാം',
      'fd.sat.ndvi': 'NDVI ആരോഗ്യം',
      'fd.sat.ndwi': 'NDWI ഈർപ്പം',
      'fd.sat.stress': 'സമ്മർദ്ദ മുന്നറിയിപ്പ്',
      'fd.sat.sensors': 'സെൻസറുകൾ',
      'fd.ai.h': 'AI ഫാം ഉപദേശകൻ',
      'fd.ai.sub': 'Agri Cloud ML · 5M+ ഇന്ത്യൻ ഫാം ഡാറ്റയിൽ പരിശീലിപ്പിച്ചത്',
      'fd.ai.ask': 'ചോദിക്കുക →',
      'fd.ai.clear': 'മായ്ക്കുക',
      'fd.ai.ph': 'ഏതെങ്കിലും പ്ലോട്ട് (F1–F8), NDVI, സ്റ്റോക്ക്, കീടങ്ങൾ അല്ലെങ്കിൽ വില ചോദിക്കുക...',
      'fd.crops.h': 'വിള വിവരങ്ങൾ',
      'fd.crops.ledger_h': 'സീസണൽ ചെലവ് & അറ്റാദായ കണക്ക്',
      'fd.crops.season_pdf': 'സീസൺ PDF',
      'fd.crops.add_btn': '+ ചേർക്കുക',
      'fd.soil.h': 'മണ്ണ് പരിശോധനാ റിപ്പോർട്ട്',
      'fd.soil.calc_h': 'വളം അളവും സ്റ്റോക്ക് കുറവും കണക്കുകൂട്ടൽ',
      'fd.soil.calc_btn': 'വീണ്ടും കണക്കാക്കുക',
      'fd.pest.h': 'കീട-രോഗ നിരീക്ഷണം',
      'fd.pest.sub': 'ഇല ചിത്ര വിശകലനവും സെൻസർ ഡാറ്റയും വഴി AI കണ്ടെത്തൽ',
      'fd.pest.scan_h': 'ഇല രോഗ സ്കാനർ (ബ്രൗസർ അധിഷ്ഠിതം)',
      'fd.pest.scan_btn': 'ഇല പരിശോധിക്കുക',
      'fd.pest.ask_ai': 'AI ചികിത്സ ചോദിക്കുക',
      'fd.inv.h': 'ഫാം സ്റ്റോക്ക് ഇൻവെന്ററി',
      'fd.inv.sub': 'വിത്തുകൾ, വളങ്ങൾ, കീടനാശിനികൾ, ഉപകരണങ്ങൾ എന്നിവയുടെ സ്റ്റോക്ക് നില',
      'idx.net.online': 'ഓൺലൈൻ സിങ്ക്',
      'idx.net.offline': 'ഓഫ്‌ലൈൻ കാഷ്',
      'fd.crops.cal_h': 'സീസണൽ വിള കലണ്ടർ (ഖരീഫ് / റാബി / സെയ്ദ്)',
      'fd.ai.mic': 'വോയ്സ്',
      'fd.ai.tts': 'കേൾക്കുക',
      'fd.set.backup_h': 'വർക്ക്‌സ്പേസ് ബാക്കപ്പും പുനഃസ്ഥാപിക്കലും (JSON)'
    },
    hi: {
      // Shared / Nav
      'nav.solutions': 'समाधान',
      'nav.how': 'कैसे काम करता है',
      'nav.crops': 'फसल मॉनिटर',
      'nav.weather': 'मौसम',
      'nav.pricing': 'प्लान्स',
      'nav.about': 'हमारे बारे में',
      'nav.login': 'फार्म लॉगिन',
      'nav.start': 'शुरू करें',

      // index.html — Hero & Core Sections
      'idx.hero.badge_prefix': 'पूरे भारत में',
      'idx.hero.badge_suffix': '+ खेतों का भरोसा',
      'idx.hero.title': 'अगली पीढ़ी के लिए\nस्मार्ट खेती',
      'idx.hero.sub': 'रीयल-टाइम फसल निगरानी, मिट्टी विश्लेषण, सैटेलाइट इमेजिंग और IoT-आधारित फार्म प्रबंधन — आधुनिक भारतीय कृषि के लिए एक संपूर्ण प्लेटफॉर्म।',
      'idx.hero.cta1': 'फार्म डैशबोर्ड खोलें',
      'idx.hero.cta2': 'समाधान देखें ↓',
      'idx.hero.stat1': 'फसल उपज सटीकता',
      'idx.hero.stat2': 'सक्रिय खेत',
      'idx.hero.stat3': 'किसानों की बचत',
      'idx.card.title': 'लाइव फार्म स्थिति — तिरुवल्ला',
      'idx.card.temp': 'तापमान',
      'idx.card.humid': 'नमी',
      'idx.card.soil': 'मिट्टी की नमी',
      'idx.card.light': 'प्रकाश तीव्रता',
      'idx.card.alert': 'सिंचाई की सलाह — फ़ील्ड 3 में नमी सीमा से कम',

      'idx.sol.tag': 'हमारा प्लेटफॉर्म',
      'idx.sol.h': 'संपूर्ण फार्म प्रबंधन सूट',
      'idx.sol.p': 'पूरे भारत में डेटा-आधारित आधुनिक खेती चलाने के लिए हर ज़रूरी सुविधा',
      'idx.how.tag': 'कैसे काम करता है',
      'idx.how.h': '3 आसान चरणों में शुरुआत करें',
      'idx.how.p': '48 घंटों के भीतर इंस्टॉलेशन से लेकर सटीक सुझाव तक',
      'idx.step1.h': 'सेंसर लगाएं',
      'idx.step2.h': 'खेत जोड़ें',
      'idx.step3.h': 'स्मार्ट खेती करें',
      'idx.crop.tag': 'लाइव डेटा',
      'idx.crop.h': 'रीयल-टाइम फसल मॉनिटर',
      'idx.crop.p': 'केरल भर में हमारे सेंसर नेटवर्क से लाइव डेटा',
      'idx.wx.tag': 'पूर्वानुमान',
      'idx.wx.h': '5-दिन का मौसम पूर्वानुमान',
      'idx.mkt.tag': 'मंडी जानकारी',
      'idx.mkt.h': 'लाइव मंडी भाव',
      'idx.roi.tag': 'ROI और प्लान्स',
      'idx.roi.h': 'अपने खेत की बचत का अनुमान लगाएं',
      'idx.roi.area': 'खेत का क्षेत्रफल',
      'idx.roi.crop': 'मुख्य फसल',
      'idx.roi.water': 'सालाना पानी की बचत',
      'idx.roi.gain': 'अनुमानित अतिरिक्त लाभ',
      'idx.roi.tier': 'सुझाया गया प्लान',
      'idx.abt.tag': 'हमारे बारे में',
      'idx.abt.h': 'किसानों द्वारा निर्मित, तकनीक से सशक्त',
      'idx.faq.tag': 'सवाल-जवाब',
      'idx.faq.h': 'सामान्य प्रश्न',
      'idx.reg.h': 'आज ही अपने खेत की निगरानी शुरू करें',
      'idx.reg.p': '3,200+ किसानों से जुड़ें। 30-दिन का मुफ्त ट्रायल। कोई क्रेडिट कार्ड नहीं।',
      'idx.reg.name': 'आपका नाम',
      'idx.reg.phone': 'फ़ोन नंबर',
      'idx.reg.loc': 'जिला / गाँव',
      'idx.reg.btn': 'मुफ्त ट्रायल पाएं →',

      // login.html
      'log.status': 'सिस्टम ऑनलाइन',
      'log.home': '← होम',
      'log.sub': 'स्मार्ट फार्म प्रबंधन प्रणाली',
      'log.hdr': 'सुरक्षित एक्सेस टर्मिनल',
      'log.uid': 'फार्म आईडी / यूज़र आईडी',
      'log.uid_ph': 'अपनी आईडी दर्ज करें',
      'log.key': 'एक्सेस कुंजी (पासवर्ड)',
      'log.keep': 'सत्र सक्रिय रखें',
      'log.forgot': 'पासवर्ड भूल गए?',
      'log.btn': '▶ लॉगिन करें',
      'log.err': '⛔ विवरण मेल नहीं खाते — प्रवेश अस्वीकृत',
      'log.demo': 'त्वरित डेमो खाते और ट्रैप परीक्षण',

      // farm-details.html
      'fd.sec.overview': 'अवलोकन',
      'fd.sec.mgmt': 'प्रबंधन',
      'fd.sec.intel': 'जानकारी',
      'fd.sec.sys': 'सिस्टम',
      'fd.nav.overview': 'फार्म डैशबोर्ड',
      'fd.nav.crops': 'फसल विवरण',
      'fd.nav.sensors': 'IoT सेंसर',
      'fd.nav.irrigation': 'सिंचाई नियंत्रण',
      'fd.nav.satellite': 'सैटेलाइट मैप्स',
      'fd.nav.soil': 'मिट्टी रिपोर्ट',
      'fd.nav.pest': 'कीट और रोग',
      'fd.nav.inventory': 'स्टॉक इन्वेंटरी',
      'fd.nav.market': 'मंडी भाव',
      'fd.nav.weather': 'मौसम',
      'fd.nav.ai': 'AI सलाहकार',
      'fd.nav.logs': 'गतिविधि लॉग',
      'fd.nav.settings': 'सेटिंग्स',
      'fd.ov.health': 'स्वास्थ्य स्कोर',
      'fd.ov.water': 'आज का जल उपयोग',
      'fd.ov.crops': 'सक्रिय फसलें',
      'fd.ov.yield': 'अनुमानित फसल मूल्य',
      'fd.sat.h': 'NDVI मैप — पूरा फार्म',
      'fd.sat.ndvi': 'NDVI स्वास्थ्य',
      'fd.sat.ndwi': 'NDWI नमी',
      'fd.sat.stress': 'तनाव अलर्ट',
      'fd.sat.sensors': 'सेंसर',
      'fd.ai.h': 'AI फार्म सलाहकार',
      'fd.ai.sub': 'Agri Cloud ML द्वारा संचालित · 5M+ भारतीय कृषि डेटा पर प्रशिक्षित',
      'fd.ai.ask': 'पूछें →',
      'fd.ai.clear': 'साफ़ करें',
      'fd.ai.ph': 'किसी भी प्लॉट (F1–F8), NDVI, स्टॉक, कीट या मंडी भाव के बारे में पूछें...',
      'fd.crops.h': 'फसल विवरण',
      'fd.crops.ledger_h': 'मौसमी खर्च और शुद्ध लाभ खाता',
      'fd.crops.season_pdf': 'सीज़न PDF',
      'fd.crops.add_btn': '+ प्रविष्टि जोड़ें',
      'fd.soil.h': 'मिट्टी जांच रिपोर्ट',
      'fd.soil.calc_h': 'उर्वरक खुराक और स्टॉक-अंतर कैलकुलेटर',
      'fd.soil.calc_btn': 'पुनः गणना करें',
      'fd.pest.h': 'कीट और रोग निगरानी',
      'fd.pest.sub': 'पत्ती छवि विश्लेषण और सेंसर डेटा से AI पहचान',
      'fd.pest.scan_h': 'पत्ती रोग स्कैनर (क्लाइंट-साइड)',
      'fd.pest.scan_btn': 'पत्ती जांचें',
      'fd.pest.ask_ai': 'AI उपचार पूछें',
      'fd.inv.h': 'फार्म स्टॉक इन्वेंटरी',
      'fd.inv.sub': 'बीज, उर्वरक, कीटनाशक और उपकरण स्टॉक स्तर',
      'idx.net.online': 'ऑनलाइन सिंक',
      'idx.net.offline': 'ऑफ़लाइन कैश',
      'fd.crops.cal_h': 'मौसमी फसल कैलेंडर (खरीफ / रबी / जायद)',
      'fd.ai.mic': 'बोलें',
      'fd.ai.tts': 'सुनें',
      'fd.set.backup_h': 'वर्कस्पेस बैकअप और रीस्टोर (JSON)'
    }
  };

  function getStoredLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch (e) {}
    return 'en';
  }

  function tAgri(key, fallback) {
    const lang = getStoredLang();
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ||
      (TRANSLATIONS.en && TRANSLATIONS.en[key]) ||
      fallback || key;
  }

  function applyTranslations(lang) {
    const activeLang = SUPPORTED.includes(lang) ? lang : 'en';
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
    document.documentElement.lang = activeLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = dict[key] || TRANSLATIONS.en[key];
      if (!val) return;
      if (val.includes('\n')) {
        el.innerHTML = val.split('\n').map(line =>
          line.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))
        ).join('<br>');
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = dict[key] || TRANSLATIONS.en[key];
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('.lang-select').forEach(sel => {
      if (sel.value !== activeLang) sel.value = activeLang;
    });

    window.dispatchEvent(new CustomEvent('agri:langchange', { detail: { lang: activeLang } }));
  }

  function setAgriLang(lang) {
    const next = SUPPORTED.includes(lang) ? lang : 'en';
    try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
    applyTranslations(next);
  }

  window.getAgriLang = getStoredLang;
  window.setAgriLang = setAgriLang;
  window.tAgri = tAgri;
  window.applyAgriTranslations = applyTranslations;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyTranslations(getStoredLang()));
  } else {
    applyTranslations(getStoredLang());
  }
})();
