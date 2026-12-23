/* Website QR printed on every receipt.
   Leave empty: it uses the address the site is opened from.
   Or put your own, e.g. "https://yourdomain.com/" */
var KFM_SITE_URL="https://mohamedsaudbinyunus-cmd.github.io/Kangaroo-Fresh-Mart/";
function kfmSiteUrl(){return KFM_SITE_URL||(/^https?:$/.test(location.protocol)?new URL("./",location.href).href:"")}
function kfmSiteQr(){var u=kfmSiteUrl();if(!u||!window.qrcode)return null;var q=qrcode(0,"M");q.addData(u);q.make();return q}
function kfmSiteQrBlock(){var q=kfmSiteQr();if(!q)return"";
 return '<div style="text-align:center;margin:14px auto 0"><div style="width:120px;margin:0 auto;background:#fff">'+q.createSvgTag({cellSize:4,margin:16,scalable:true})+'</div><div style="font-size:12px">Scan to visit our website<br>আমাদের ওয়েবসাইট দেখতে স্ক্যান করুন</div></div>'}
