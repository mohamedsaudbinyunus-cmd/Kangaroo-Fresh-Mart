/* ===================== KANGAROO FRESH MART - SHOP SETTINGS =====================
   This is the ONE file you edit. Keep firebaseUrl / apiKey the same as in admin.html.
   Leave firebaseUrl empty to try everything locally (same browser only). */
window.KFM_CONFIG={
  firebaseUrl:"https://kangaroo-fresh-mart-f77fb-default-rtdb.firebaseio.com/",
  apiKey:"AIzaSyDodXN3fyUBpybYvq7ko_ziNlXT0snKjs0",
  localPin:""
};

/* Shop details (admin > Settings overrides most of these live) */
const CONFIG={
 whatsapp:"8801882475941",      // country code first, no + sign
 phone:"+880 1882 475941",
 nagad:"01882475941",
 address:"4 Bruthen Court, Brookfield VIC 3338, Australia",
 hours:"Daily, 8:00 am – 10:00 pm",
 currency:"৳",
 sizes:{s:{en:"Small",bn:"ছোট",x:.85},m:{en:"Medium",bn:"মাঝারি",x:1},b:{en:"Big",bn:"বড়",x:1.2}}, // SAMPLE: x = price multiplier vs the listed price
 packX:{s:.55,m:1,b:1.8},       // SAMPLE: size multipliers for packs, bottles and jars
 packIds:"tea biscuit juice chips softdrink water chocolate coffee greentea energydrink chanachur nimki cracker candy milk yogurt mishtidoi lassi ghee cream condensed cheese butter powdermilk paneer oil mustardoil honey jam peanutbutter ketchup soysauce vinegar pickle noodles pasta oats cornflakes cashew almond raisin bakingpowder vermicelli turmeric chilipowder cumin cuminpowder corianderpowder blackpepper cinnamon cardamom cloves bayleaf mustardseed panchphoron garammasala methi kalojira dryChili biryanimasala bread bun rusk croissant paratha nuggets peas fries icecream samosa mixveg springroll dishwash floorcleaner toiletcleaner garbagebag tissue foil laundrysoap candle battery coil soap shampoo toothpaste handwash lotion coconutoil deodorant sanitizer pads diaper babypowder formula babysoap wipes cerelac", // products that get size buttons with pack pricing
 sizedIds:"hilsa rohu pangas tilapia catla koi pabda cabbage cauliflower gourd pumpkin pineapple coconut dragonfruit papaya watermelon melon jackfruit cake", // products that get size buttons
 cardPayUrl:"",                // paste your payment-gateway link (SSLCOMMERZ, aamarPay, Stripe Payment Link, your bank). Use {amount} for the order total. Empty = card option stays hidden
 expressFee:50,                // extra charge for Express delivery (sample)
 reviews:[],                   // approved reviews to show, e.g. {n:"Rahim",r:5,en:"Very fresh fish!",bn:"খুব তাজা মাছ!"}
 social:{x:"",telegram:"",facebook:"https://www.facebook.com/share/1YJD779mSB/?mibextid=wwXIfr",instagram:"",tiktok:"",youtube:""},   // your social pages (leave empty to hide)
 openHour:8, closeHour:22,   // 24-hour clock, for the "Open now" badge
 coupons:{FRESH10:{pct:10,min:500},WELCOME50:{off:50,min:300}}, // SAMPLE codes: edit or delete
 deliveryFee:60,                // sample value: set your real delivery charge
 freeOver:1000,                 // sample value: free delivery above this amount
 sheetUrl:"",                   // Google Apps Script web app URL (orders and sign-ins go to your sheet)
 googleClientId:""              // Google OAuth Client ID (turns on "Continue with Google")
};
const PAY=[
 {k:"nagad",en:"Nagad",bn:"নগদ",e:"😀",logo:"images/pay-nagad.png",type:"wallet",num:CONFIG.nagad},
 {k:"bkash",en:"bKash",bn:"বিকাশ",e:"🅱️",logo:"images/pay-bkash.png",type:"wallet",num:"01873825437"},
 {k:"rocket",en:"Rocket",bn:"রকেট",e:"🟣",type:"wallet",num:"01XXXXXXXXXX"},
 {k:"upay",en:"Upay",bn:"উপায়",e:"🟡",type:"wallet",num:"01XXXXXXXXX"},
 {k:"bank",en:"Bank transfer",bn:"ব্যাংক ট্রান্সফার",e:"🏦",type:"bank",info:"Bank XXXX · A/C name XXXX · A/C no XXXX · Branch XXXX"},
 {k:"cardonline",en:"Debit / Credit card (online)",bn:"ডেবিট / ক্রেডিট কার্ড (অনলাইন)",e:"💳",type:"gateway",url:CONFIG.cardPayUrl},
 {k:"card",en:"Card (on delivery/pickup)",bn:"কার্ড (ডেলিভারি/পিকআপে)",e:"💳",type:"pos",on:true},
 {k:"cash",en:"Cash (on delivery/pickup)",bn:"ক্যাশ (ডেলিভারি/পিকআপে)",e:"💵",type:"cash"}
];
window.CONFIG=CONFIG;window.PAY=PAY;
