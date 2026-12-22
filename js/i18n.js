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
      'fd.set.backup_h': 'Workspace Backup & Restore (Offline JSON)',
      'fd.hdr.farmid': 'Farm ID:',
      'fd.hdr.synced': 'Synced:',
      'fd.ov.irr_alert': 'Irrigation Alert:',
      'fd.ov.view': 'View →',
      'fd.ov.live_sen': 'Live Sensors',
      'fd.ov.online12': '● 12 online',
      'fd.ov.temp': 'Air Temp',
      'fd.ov.hum': 'Humidity',
      'fd.ov.soil': 'Soil Moisture',
      'fd.ov.ph': 'Soil pH',
      'fd.ov.wind': 'Wind',
      'fd.ov.light': 'Light',
      'fd.ov.rain': 'Rainfall',
      'fd.ov.co2': 'CO₂',
      'fd.ov.moist_7d': 'Soil Moisture — 7 Days',
      'fd.ov.alerts': 'Recent Alerts',
      'fd.ov.all_logs': 'All logs →',
      'fd.ov.snap': 'Quick Snapshot',
      'fd.ov.top_prices': 'Top Prices',
      'fd.ov.lbl_alerts': 'Alerts',
      'fd.ov.lbl_sensors': 'Sensors',
      'fd.crops.area': 'Total Crop Area',
      'fd.crops.avg_health': 'Avg Health',
      'fd.crops.at_risk': 'At-Risk Crops',
      'fd.crops.next_harv': 'Next Harvest',
      'fd.crops.all_h': 'All Crops — Full Status',
      'fd.crops.ov_h': 'Crop Health Overview',
      'fd.crops.sched_h': 'Harvest Schedule',
      'fd.crops.sow': 'Sow',
      'fd.crops.grow': 'Grow',
      'fd.crops.harv': 'Harvest',
      'fd.sen.h': 'IoT Sensor Network',
      'fd.sen.online': 'Online',
      'fd.sen.pts': 'Data Points Today',
      'fd.sen.batt': 'Battery Low',
      'fd.sen.net': 'Network',
      'fd.sen.all_h': 'All Sensors — Live Readings',
      'fd.sen.temp_h': 'Temperature Trend — 24 Hours',
      'fd.sen.cfg_h': 'Sensor Settings',
      'fd.sen.int_lbl': 'Reading Interval',
      'fd.sen.moist_lbl': 'Moisture Alert Threshold (%)',
      'fd.sen.temp_lbl': 'Temperature Alert (°C)',
      'fd.sen.save': 'Save Settings',
      'fd.irr.h': 'Irrigation Control',
      'fd.irr.sub': 'Smart scheduling based on soil moisture, evapotranspiration & weather',
      'fd.irr.today': 'Today Usage',
      'fd.irr.month': 'This Month',
      'fd.irr.need': 'Needs Water',
      'fd.irr.pump': 'Pump A',
      'fd.irr.man_h': 'Manual Override',
      'fd.irr.sel_field': 'Select Field',
      'fd.irr.dur': 'Duration (minutes)',
      'fd.irr.method': 'Method',
      'fd.irr.start': '▶ Start Now',
      'fd.irr.pause': '⏸ Pause All',
      'fd.irr.chart_h': 'Water Usage — 7 Days',
      'fd.sat.avg_ndvi': 'Avg NDVI',
      'fd.sat.stress_area': 'Stressed Area',
      'fd.sat.coverage': 'Coverage',
      'fd.sat.next_pass': 'Next Pass',
      'fd.soil.npk_h': 'N-P-K Analysis — All Fields',
      'fd.soil.ph_h': 'pH Levels — All Fields',
      'fd.soil.sched_h': 'Schedule New Soil Test',
      'fd.soil.submit': 'Submit Request',
      'fd.soil.plot': 'Select Plot',
      'fd.soil.area': 'Target Area (ha)',
      'fd.pest.active_n': 'Active Alerts',
      'fd.pest.risk_fields': 'At-Risk Fields',
      'fd.pest.scans_wk': 'AI Scans This Week',
      'fd.pest.saved': 'Loss Prevented',
      'fd.pest.alerts_h': 'Active Alerts',
      'fd.pest.risk_h': 'Risk by Field',
      'fd.pest.upload_h': 'Upload Leaf Photo or Test Preset',
      'fd.pest.diag_h': 'Diagnosis Output',
      'fd.inv.low': 'Low Stock',
      'fd.inv.skus': 'Total SKUs',
      'fd.inv.exp': 'Expiring Soon',
      'fd.inv.val': 'Stock Value',
      'fd.inv.stock_h': 'Inventory Stock',
      'fd.inv.export_csv': 'Export CSV',
      'fd.inv.add': '+ Add Item',
      'fd.inv.search_ph': 'Search inventory...',
      'fd.mkt.h': 'Market Intelligence',
      'fd.mkt.sub': 'Live Kerala Mandi prices — refreshed every 15 minutes',
      'fd.mkt.all_h': 'All Commodity Prices',
      'fd.mkt.trend_h': 'Price Trends — 30 Days',
      'fd.wx.h': 'Farm Weather Forecast',
      'fd.wx.sub': 'Tiruvalla, Kerala — IMD hyper-local · Updated every 3 hours',
      'fd.wx.hourly_h': 'Hourly Forecast — Today',
      'fd.ai.recs_h': "This Week's Recommendations",
      'fd.ai.click_hint': 'Click any card to ask AI',
      'fd.ai.ask_h': 'Ask AI Advisor',
      'fd.ai.live_sync': 'Live sensor sync active',
      'fd.ai.chip_sum': 'Farm summary',
      'fd.ai.chip_ndvi': 'NDVI check',
      'fd.ai.chip_f3': 'Irrigate F3?',
      'fd.ai.chip_fert': 'Fertilizer stock',
      'fd.ai.chip_blight': 'Banana blight',
      'fd.ai.chip_turm': 'Turmeric price',
      'fd.logs.h': 'Activity Logs',
      'fd.logs.sub': 'Complete audit trail — all farm events, alerts and system actions',
      'fd.logs.all_h': 'Full Activity Log',
      'fd.logs.print_pdf': 'Print PDF',
      'fd.logs.search_ph': 'Search logs...',
      'fd.set.h': 'Settings',
      'fd.set.sub': 'Farm profile, notifications, security and system preferences',
      'fd.set.profile_h': 'Farm Profile',
      'fd.set.save_prof': 'Save Profile',
      'fd.set.pw_h': 'Change Password',
      'fd.set.pw_btn': 'Update Password',
      'fd.set.notif_h': 'Notification Preferences',
      'fd.set.save_pref': 'Save Preferences',
      'fd.set.exp_json': '⬇ Export Backup JSON',
      'fd.set.imp_json': '⬆ Import Backup JSON',
      'idx.sol.s1': 'IoT Sensor Network',
      'idx.sol.s2': 'Crop Analytics AI',
      'idx.sol.s3': 'Smart Irrigation',
      'idx.sol.s4': 'Satellite Monitoring',
      'idx.sol.s5': 'Market Intelligence',
      'idx.sol.s6': 'Soil Intelligence',
      'idx.plan.c1': 'Start Free Trial',
      'idx.plan.c2': 'Choose Pro Plan',
      'idx.plan.c3': 'Request Enterprise',
      'idx.testi.h': 'What Farmers Are Saying',
      'idx.abt.s1': 'Average Yield Increase',
      'idx.abt.s2': 'Water Savings',
      'idx.abt.s3': 'Farmer Rating'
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
      'fd.set.backup_h': 'വർക്ക്‌സ്പേസ് ബാക്കപ്പും പുനഃസ്ഥാപിക്കലും (JSON)',
      'fd.hdr.farmid': 'ഫാം ഐഡി:',
      'fd.hdr.synced': 'സിങ്ക്:',
      'fd.ov.irr_alert': 'ജലസേചന മുന്നറിയിപ്പ്:',
      'fd.ov.view': 'കാണുക →',
      'fd.ov.live_sen': 'തത്സമയ സെൻസറുകൾ',
      'fd.ov.online12': '● 12 ഓൺലൈൻ',
      'fd.ov.temp': 'താപനില',
      'fd.ov.hum': 'ഈർപ്പം',
      'fd.ov.soil': 'മണ്ണിലെ ഈർപ്പം',
      'fd.ov.ph': 'മണ്ണ് pH',
      'fd.ov.wind': 'കാറ്റ്',
      'fd.ov.light': 'പ്രകാശം',
      'fd.ov.rain': 'മഴ',
      'fd.ov.co2': 'CO₂',
      'fd.ov.moist_7d': 'മണ്ണിലെ ഈർപ്പം — 7 ദിവസം',
      'fd.ov.alerts': 'സമീപകാല മുന്നറിയിപ്പുകൾ',
      'fd.ov.all_logs': 'എല്ലാ രേഖകളും →',
      'fd.ov.snap': 'ദ്രുത അവലോകനം',
      'fd.ov.top_prices': 'പ്രധാന വിലകൾ',
      'fd.ov.lbl_alerts': 'മുന്നറിയിപ്പുകൾ',
      'fd.ov.lbl_sensors': 'സെൻസറുകൾ',
      'fd.crops.area': 'ആകെ കൃഷി വിസ്തീർണ്ണം',
      'fd.crops.avg_health': 'ശരാശരി ആരോഗ്യം',
      'fd.crops.at_risk': 'അപകടസാധ്യതയുള്ളവ',
      'fd.crops.next_harv': 'അടുത്ത വിളവെടുപ്പ്',
      'fd.crops.all_h': 'എല്ലാ വിളകളും — പൂർണ്ണ നില',
      'fd.crops.ov_h': 'വിള ആരോഗ്യ അവലോകനം',
      'fd.crops.sched_h': 'വിളവെടുപ്പ് പട്ടിക',
      'fd.crops.sow': 'വിതയ്ക്കൽ',
      'fd.crops.grow': 'വളർച്ച',
      'fd.crops.harv': 'വിളവെടുപ്പ്',
      'fd.sen.h': 'IoT സെൻസർ നെറ്റ്‌വർക്ക്',
      'fd.sen.online': 'ഓൺലൈൻ',
      'fd.sen.pts': 'ഇന്നത്തെ ഡാറ്റാ പോയിന്റുകൾ',
      'fd.sen.batt': 'ബാറ്ററി കുറവ്',
      'fd.sen.net': 'നെറ്റ്‌വർക്ക്',
      'fd.sen.all_h': 'എല്ലാ സെൻസറുകളും — തത്സമയ റീഡിംഗ്',
      'fd.sen.temp_h': 'താപനില മാറ്റം — 24 മണിക്കൂർ',
      'fd.sen.cfg_h': 'സെൻസർ ക്രമീകരണങ്ങൾ',
      'fd.sen.int_lbl': 'റീഡിംഗ് ഇടവേള',
      'fd.sen.moist_lbl': 'ഈർപ്പ മുന്നറിയിപ്പ് പരിധി (%)',
      'fd.sen.temp_lbl': 'താപനില മുന്നറിയിപ്പ് (°C)',
      'fd.sen.save': 'സേവ് ചെയ്യുക',
      'fd.irr.h': 'ജലസേചന നിയന്ത്രണം',
      'fd.irr.sub': 'മണ്ണിലെ ഈർപ്പം, കാലാവസ്ഥ എന്നിവയെ അടിസ്ഥാനമാക്കിയുള്ള സ്മാർട്ട് ഷെഡ്യൂളിംഗ്',
      'fd.irr.today': 'ഇന്നത്തെ ഉപയോഗം',
      'fd.irr.month': 'ഈ മാസം',
      'fd.irr.need': 'വെള്ളം ആവശ്യമുള്ളവ',
      'fd.irr.pump': 'പമ്പ് A',
      'fd.irr.man_h': 'മാനുവൽ നിയന്ത്രണം',
      'fd.irr.sel_field': 'ഫീൽഡ് തിരഞ്ഞെടുക്കുക',
      'fd.irr.dur': 'സമയം (മിനിറ്റ്)',
      'fd.irr.method': 'രീതി',
      'fd.irr.start': '▶ ഇപ്പോൾ തുടങ്ങുക',
      'fd.irr.pause': '⏸ എല്ലാം നിർത്തുക',
      'fd.irr.chart_h': 'ജല ഉപയോഗം — 7 ദിവസം',
      'fd.sat.avg_ndvi': 'ശരാശരി NDVI',
      'fd.sat.stress_area': 'സമ്മർദ്ദ മേഖല',
      'fd.sat.coverage': 'കവറേജ്',
      'fd.sat.next_pass': 'അടുത്ത പാസ്',
      'fd.soil.npk_h': 'N-P-K വിശകലനം — എല്ലാ ഫീൽഡുകളും',
      'fd.soil.ph_h': 'pH നില — എല്ലാ ഫീൽഡുകളും',
      'fd.soil.sched_h': 'പുതിയ മണ്ണ് പരിശോധന ബുക്ക് ചെയ്യുക',
      'fd.soil.submit': 'അപേക്ഷ സമർപ്പിക്കുക',
      'fd.soil.plot': 'പ്ലോട്ട് തിരഞ്ഞെടുക്കുക',
      'fd.soil.area': 'വിസ്തീർണ്ണം (ഹെക്ടർ)',
      'fd.pest.active_n': 'സജീവ മുന്നറിയിപ്പുകൾ',
      'fd.pest.risk_fields': 'അപകടസാധ്യതയുള്ള ഫീൽഡുകൾ',
      'fd.pest.scans_wk': 'ഈ ആഴ്ചയിലെ AI സ്കാനുകൾ',
      'fd.pest.saved': 'ഒഴിവാക്കിയ നഷ്ടം',
      'fd.pest.alerts_h': 'സജീവ മുന്നറിയിപ്പുകൾ',
      'fd.pest.risk_h': 'ഫീൽഡ് തിരിച്ചുള്ള അപകടസാധ്യത',
      'fd.pest.upload_h': 'ഇലയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക',
      'fd.pest.diag_h': 'പരിശോധനാ ഫലം',
      'fd.inv.low': 'കുറഞ്ഞ സ്റ്റോക്ക്',
      'fd.inv.skus': 'ആകെ ഇനങ്ങൾ',
      'fd.inv.exp': 'കാലാവധി അടുക്കുന്നത്',
      'fd.inv.val': 'സ്റ്റോക്ക് മൂല്യം',
      'fd.inv.stock_h': 'സ്റ്റോക്ക് വിവരങ്ങൾ',
      'fd.inv.export_csv': 'CSV എക്‌സ്‌പോർട്ട്',
      'fd.inv.add': '+ ഇനം ചേർക്കുക',
      'fd.inv.search_ph': 'സ്റ്റോക്കിൽ തിരയുക...',
      'fd.mkt.h': 'വിപണി വിവരങ്ങൾ',
      'fd.mkt.sub': 'തത്സമയ കേരള മണ്ഡി വിലകൾ — ഓരോ 15 മിനിറ്റിലും പുതുക്കുന്നു',
      'fd.mkt.all_h': 'എല്ലാ കാർഷിക വിലകളും',
      'fd.mkt.trend_h': 'വില ട്രെൻഡ് — 30 ദിവസം',
      'fd.wx.h': 'ഫാം കാലാവസ്ഥാ പ്രവചനം',
      'fd.wx.sub': 'തിരുവല്ല, കേരളം — IMD പ്രാദേശിക പ്രവചനം',
      'fd.wx.hourly_h': 'മണിക്കൂർ തിരിച്ചുള്ള പ്രവചനം — ഇന്ന്',
      'fd.ai.recs_h': 'ഈ ആഴ്ചയിലെ നിർദ്ദേശങ്ങൾ',
      'fd.ai.click_hint': 'AI-യോട് ചോദിക്കാൻ ക്ലിക്ക് ചെയ്യുക',
      'fd.ai.ask_h': 'AI ഉപദേശകനോട് ചോദിക്കുക',
      'fd.ai.live_sync': 'തത്സമയ സെൻസർ സിങ്ക് സജീവമാണ്',
      'fd.ai.chip_sum': 'ഫാം സംഗ്രഹം',
      'fd.ai.chip_ndvi': 'NDVI പരിശോധന',
      'fd.ai.chip_f3': 'F3 നനയ്ക്കണോ?',
      'fd.ai.chip_fert': 'വളം സ്റ്റോക്ക്',
      'fd.ai.chip_blight': 'വാഴ രോഗം',
      'fd.ai.chip_turm': 'മഞ്ഞൾ വില',
      'fd.logs.h': 'പ്രവർത്തന രേഖകൾ',
      'fd.logs.sub': 'എല്ലാ ഫാം സംഭവങ്ങളും മുന്നറിയിപ്പുകളും അടങ്ങിയ പൂർണ്ണ രേഖ',
      'fd.logs.all_h': 'പൂർണ്ണ പ്രവർത്തന രേഖ',
      'fd.logs.print_pdf': 'PDF പ്രിന്റ്',
      'fd.logs.search_ph': 'രേഖകളിൽ തിരയുക...',
      'fd.set.h': 'ക്രമീകരണങ്ങൾ',
      'fd.set.sub': 'ഫാം പ്രൊഫൈൽ, അറിയിപ്പുകൾ, സുരക്ഷാ ക്രമീകരണങ്ങൾ',
      'fd.set.profile_h': 'ഫാം പ്രൊഫൈൽ',
      'fd.set.save_prof': 'പ്രൊഫൈൽ സേവ് ചെയ്യുക',
      'fd.set.pw_h': 'പാസ്‌വേഡ് മാറ്റുക',
      'fd.set.pw_btn': 'പാസ്‌വേഡ് അപ്ഡേറ്റ് ചെയ്യുക',
      'fd.set.notif_h': 'അറിയിപ്പ് ക്രമീകരണങ്ങൾ',
      'fd.set.save_pref': 'ക്രമീകരണങ്ങൾ സേവ് ചെയ്യുക',
      'fd.set.exp_json': '⬇ ബാക്കപ്പ് JSON എക്സ്പോർട്ട്',
      'fd.set.imp_json': '⬆ ബാക്കപ്പ് JSON ഇംപോർട്ട്',
      'idx.sol.s1': 'IoT സെൻസർ നെറ്റ്‌വർക്ക്',
      'idx.sol.s2': 'ക്രോപ്പ് അനലിറ്റിക്സ് AI',
      'idx.sol.s3': 'സ്മാർട്ട് ജലസേചനം',
      'idx.sol.s4': 'ഉപഗ്രഹ നിരീക്ഷണം',
      'idx.sol.s5': 'വിപണി വിവരങ്ങൾ',
      'idx.sol.s6': 'മണ്ണ് പരിശോധന AI',
      'idx.plan.c1': 'സൗജന്യ ട്രയൽ തുടങ്ങുക',
      'idx.plan.c2': 'പ്രോ പ്ലാൻ തിരഞ്ഞെടുക്കുക',
      'idx.plan.c3': 'എന്റർപ്രൈസ് അഭ്യർത്ഥിക്കുക',
      'idx.testi.h': 'കർഷകരുടെ അനുഭവങ്ങൾ',
      'idx.abt.s1': 'ശരാശരി വിളവ് വർദ്ധനവ്',
      'idx.abt.s2': 'ജല ലാഭം',
      'idx.abt.s3': 'കർഷക റേറ്റിംഗ്'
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
      'fd.set.backup_h': 'वर्कस्पेस बैकअप और रीस्टोर (JSON)',
      'fd.hdr.farmid': 'फार्म आईडी:',
      'fd.hdr.synced': 'सिंक:',
      'fd.ov.irr_alert': 'सिंचाई अलर्ट:',
      'fd.ov.view': 'देखें →',
      'fd.ov.live_sen': 'लाइव सेंसर',
      'fd.ov.online12': '● 12 ऑनलाइन',
      'fd.ov.temp': 'हवा तापमान',
      'fd.ov.hum': 'नमी',
      'fd.ov.soil': 'मिट्टी की नमी',
      'fd.ov.ph': 'मिट्टी pH',
      'fd.ov.wind': 'हवा',
      'fd.ov.light': 'रोशनी',
      'fd.ov.rain': 'वर्षा',
      'fd.ov.co2': 'CO₂',
      'fd.ov.moist_7d': 'मिट्टी की नमी — 7 दिन',
      'fd.ov.alerts': 'हाल के अलर्ट',
      'fd.ov.all_logs': 'सभी लॉग →',
      'fd.ov.snap': 'त्वरित झलक',
      'fd.ov.top_prices': 'शीर्ष भाव',
      'fd.ov.lbl_alerts': 'अलर्ट',
      'fd.ov.lbl_sensors': 'सेंसर',
      'fd.crops.area': 'कुल फसल क्षेत्र',
      'fd.crops.avg_health': 'औसत स्वास्थ्य',
      'fd.crops.at_risk': 'जोखिम वाली फसलें',
      'fd.crops.next_harv': 'अगली कटाई',
      'fd.crops.all_h': 'सभी फसलें — पूर्ण स्थिति',
      'fd.crops.ov_h': 'फसल स्वास्थ्य अवलोकन',
      'fd.crops.sched_h': 'कटाई अनुसूची',
      'fd.crops.sow': 'बुवाई',
      'fd.crops.grow': 'बढ़वार',
      'fd.crops.harv': 'कटाई',
      'fd.sen.h': 'IoT सेंसर नेटवर्क',
      'fd.sen.online': 'ऑनलाइन',
      'fd.sen.pts': 'आज के डेटा बिंदु',
      'fd.sen.batt': 'कम बैटरी',
      'fd.sen.net': 'नेटवर्क',
      'fd.sen.all_h': 'सभी सेंसर — लाइव रीडिंग',
      'fd.sen.temp_h': 'तापमान रुझान — 24 घंटे',
      'fd.sen.cfg_h': 'सेंसर सेटिंग्स',
      'fd.sen.int_lbl': 'रीडिंग अंतराल',
      'fd.sen.moist_lbl': 'नमी अलर्ट सीमा (%)',
      'fd.sen.temp_lbl': 'तापमान अलर्ट (°C)',
      'fd.sen.save': 'सेटिंग्स सहेजें',
      'fd.irr.h': 'सिंचाई नियंत्रण',
      'fd.irr.sub': 'मिट्टी की नमी, वाष्पोत्सर्जन और मौसम पर आधारित स्मार्ट समय-सारणी',
      'fd.irr.today': 'आज की खपत',
      'fd.irr.month': 'इस महीने',
      'fd.irr.need': 'पानी ज़रूरी',
      'fd.irr.pump': 'पंप A',
      'fd.irr.man_h': 'मैनुअल नियंत्रण',
      'fd.irr.sel_field': 'खेत चुनें',
      'fd.irr.dur': 'अवधि (मिनट)',
      'fd.irr.method': 'तरीका',
      'fd.irr.start': '▶ अभी शुरू करें',
      'fd.irr.pause': '⏸ सभी रोकें',
      'fd.irr.chart_h': 'जल उपयोग — 7 दिन',
      'fd.sat.avg_ndvi': 'औसत NDVI',
      'fd.sat.stress_area': 'तनाव क्षेत्र',
      'fd.sat.coverage': 'कवरेज',
      'fd.sat.next_pass': 'अगला पास',
      'fd.soil.npk_h': 'N-P-K विश्लेषण — सभी खेत',
      'fd.soil.ph_h': 'pH स्तर — सभी खेत',
      'fd.soil.sched_h': 'नई मिट्टी जांच बुक करें',
      'fd.soil.submit': 'अनुरोध भेजें',
      'fd.soil.plot': 'प्लॉट चुनें',
      'fd.soil.area': 'लक्षित क्षेत्र (हेक्टेयर)',
      'fd.pest.active_n': 'सक्रिय अलर्ट',
      'fd.pest.risk_fields': 'जोखिम वाले खेत',
      'fd.pest.scans_wk': 'इस सप्ताह AI स्कैन',
      'fd.pest.saved': 'बचाया गया नुकसान',
      'fd.pest.alerts_h': 'सक्रिय अलर्ट',
      'fd.pest.risk_h': 'खेत के अनुसार जोखिम',
      'fd.pest.upload_h': 'पत्ती की फ़ोटो अपलोड करें या नमूना चुनें',
      'fd.pest.diag_h': 'निदान परिणाम',
      'fd.inv.low': 'कम स्टॉक',
      'fd.inv.skus': 'कुल आइटम',
      'fd.inv.exp': 'जल्द समाप्त',
      'fd.inv.val': 'स्टॉक मूल्य',
      'fd.inv.stock_h': 'इन्वेंटरी स्टॉक',
      'fd.inv.export_csv': 'CSV निर्यात',
      'fd.inv.add': '+ आइटम जोड़ें',
      'fd.inv.search_ph': 'स्टॉक खोजें...',
      'fd.mkt.h': 'मंडी और बाजार भाव',
      'fd.mkt.sub': 'लाइव केरल मंडी भाव — हर 15 मिनट में अपडेट',
      'fd.mkt.all_h': 'सभी फसलों के भाव',
      'fd.mkt.trend_h': 'भाव रुझान — 30 दिन',
      'fd.wx.h': 'खेत मौसम पूर्वानुमान',
      'fd.wx.sub': 'तिरुवल्ला, केरल — IMD स्थानीय पूर्वानुमान',
      'fd.wx.hourly_h': 'प्रति घंटा पूर्वानुमान — आज',
      'fd.ai.recs_h': 'इस सप्ताह की सिफ़ारिशें',
      'fd.ai.click_hint': 'AI से पूछने के लिए कार्ड दबाएं',
      'fd.ai.ask_h': 'AI सलाहकार से पूछें',
      'fd.ai.live_sync': 'लाइव सेंसर सिंक सक्रिय',
      'fd.ai.chip_sum': 'फार्म सारांश',
      'fd.ai.chip_ndvi': 'NDVI जांच',
      'fd.ai.chip_f3': 'F3 में सिंचाई?',
      'fd.ai.chip_fert': 'उर्वरक स्टॉक',
      'fd.ai.chip_blight': 'केला रोग',
      'fd.ai.chip_turm': 'हल्दी का भाव',
      'fd.logs.h': 'गतिविधि लॉग',
      'fd.logs.sub': 'सभी खेत घटनाओं, अलर्ट और सिस्टम कार्यों का पूरा रिकॉर्ड',
      'fd.logs.all_h': 'पूर्ण गतिविधि लॉग',
      'fd.logs.print_pdf': 'PDF प्रिंट',
      'fd.logs.search_ph': 'लॉग खोजें...',
      'fd.set.h': 'सेटिंग्स',
      'fd.set.sub': 'फार्म प्रोफ़ाइल, सूचनाएं, सुरक्षा और सिस्टम प्राथमिकताएं',
      'fd.set.profile_h': 'फार्म प्रोफ़ाइल',
      'fd.set.save_prof': 'प्रोफ़ाइल सहेजें',
      'fd.set.pw_h': 'पासवर्ड बदलें',
      'fd.set.pw_btn': 'पासवर्ड अपडेट करें',
      'fd.set.notif_h': 'सूचना प्राथमिकताएं',
      'fd.set.save_pref': 'प्राथमिकताएं सहेजें',
      'fd.set.exp_json': '⬇ बैकअप JSON निर्यात',
      'fd.set.imp_json': '⬆ बैकअप JSON आयात',
      'idx.sol.s1': 'IoT सेंसर नेटवर्क',
      'idx.sol.s2': 'क्रॉप एनालिटिक्स AI',
      'idx.sol.s3': 'स्मार्ट सिंचाई',
      'idx.sol.s4': 'सैटेलाइट निगरानी',
      'idx.sol.s5': 'मंडी और बाजार जानकारी',
      'idx.sol.s6': 'मिट्टी जांच AI',
      'idx.plan.c1': 'मुफ्त ट्रायल शुरू करें',
      'idx.plan.c2': 'प्रो प्लान चुनें',
      'idx.plan.c3': 'एंटरप्राइज अनुरोध करें',
      'idx.testi.h': 'किसानों के अनुभव',
      'idx.abt.s1': 'औसत उपज वृद्धि',
      'idx.abt.s2': 'पानी की बचत',
      'idx.abt.s3': 'किसान रेटिंग'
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

  const LANG_META = [
    { code: 'en', badge: 'EN', native: 'English', sub: 'Default' },
    { code: 'ml', badge: 'ML', native: 'മലയാളം', sub: 'Malayalam' },
    { code: 'hi', badge: 'HI', native: 'हिन्दी', sub: 'Hindi' }
  ];

  const GLOBE_SVG = '<svg class="agri-lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  const CHEVRON_SVG = '<svg class="agri-lang-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const CHECK_SVG = '<svg class="agri-lang-opt-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function closeAllLangPickers() {
    document.querySelectorAll('.agri-lang-picker.open').forEach(p => {
      p.classList.remove('open');
      const btn = p.querySelector('.agri-lang-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function enhanceLanguagePickers() {
    if (typeof document.createElement !== 'function') return;
    document.querySelectorAll('select.lang-select').forEach(sel => {
      if (sel.dataset.enhancedLang === '1') return;
      sel.dataset.enhancedLang = '1';

      const wrapper = document.createElement('div');
      wrapper.className = 'agri-lang-picker';

      const parent = sel.parentNode;
      if (!parent) return;
      parent.insertBefore(wrapper, sel);
      wrapper.appendChild(sel);
      sel.classList.add('agri-lang-native');
      sel.tabIndex = -1;
      sel.setAttribute('aria-hidden', 'true');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'agri-lang-btn';
      btn.setAttribute('aria-haspopup', 'listbox');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Select language');
      btn.innerHTML = `${GLOBE_SVG}<span class="agri-lang-code">EN</span><span class="agri-lang-label">English</span>${CHEVRON_SVG}`;

      const menu = document.createElement('div');
      menu.className = 'agri-lang-menu';
      menu.setAttribute('role', 'listbox');
      menu.setAttribute('aria-label', 'Available languages');

      LANG_META.forEach(item => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'agri-lang-option';
        opt.setAttribute('role', 'option');
        opt.dataset.lang = item.code;
        opt.setAttribute('aria-selected', 'false');
        opt.innerHTML =
          `<span class="agri-lang-opt-badge">${item.badge}</span>` +
          `<span class="agri-lang-opt-text"><span class="agri-lang-opt-native">${item.native}</span><span class="agri-lang-opt-sub">${item.sub}</span></span>` +
          CHECK_SVG;
        opt.addEventListener('click', ev => {
          ev.stopPropagation();
          closeAllLangPickers();
          setAgriLang(item.code);
        });
        menu.appendChild(opt);
      });

      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        const isOpen = wrapper.classList.contains('open');
        closeAllLangPickers();
        if (!isOpen) {
          wrapper.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      wrapper.appendChild(btn);
      wrapper.appendChild(menu);
    });

    if (!window.__agriLangPickerBound) {
      window.__agriLangPickerBound = true;
      document.addEventListener('click', closeAllLangPickers);
      document.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') closeAllLangPickers();
      });
    }
  }

  function syncLanguagePickers(activeLang) {
    const info = LANG_META.find(m => m.code === activeLang) || LANG_META[0];
    document.querySelectorAll('.agri-lang-picker').forEach(picker => {
      const codeEl = picker.querySelector('.agri-lang-code');
      const labelEl = picker.querySelector('.agri-lang-label');
      if (codeEl) codeEl.textContent = info.badge;
      if (labelEl) labelEl.textContent = info.native;
      picker.querySelectorAll('.agri-lang-option').forEach(opt => {
        const isActive = opt.dataset.lang === activeLang;
        opt.classList.toggle('active', isActive);
        opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    });
  }

  function applyTranslations(lang) {
    const activeLang = SUPPORTED.includes(lang) ? lang : 'en';
    const dict = TRANSLATIONS[activeLang] || TRANSLATIONS.en;
    document.documentElement.lang = activeLang;

    enhanceLanguagePickers();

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
    syncLanguagePickers(activeLang);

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
