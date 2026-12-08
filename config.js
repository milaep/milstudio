const CONFIG={
 name:"Milaep", location:"Indonesia",
 headline:"Edits for the love of the game.", // the big line at the top of the page
 bio:"Football editor & creator. I create football edits and share free resources to help other editors grow.",
 email:"contactmil01@gmail.com",
 tiktok:"https://tiktok.com/@m1l.aep",
 team:[ // 3 slides: image = file path or data URI (empty = placeholder); add or remove slides freely
  {image:"Images/real-madrid.webp",title:"Real Madrid",desc:"Hala Madrid y nada más."},
  {image:"Images/real-madrid-2.webp",title:"Real Madrid",desc:"Hala Madrid y nada más."},
  {image:"Images/real-madrid-3.webp",title:"Real Madrid",desc:"Hala Madrid y nada más."}
 ],
 projects:[ /* paste full TikTok video links as {url:"…/video/123…"}; add thumb:"Images/name.webp" for a cover */
  {url:"https://www.tiktok.com/@m1l.aep/video/7496835924240649479",thumb:"Images/1.webp"},
  {url:"https://www.tiktok.com/@m1l.aep/video/7585093793406258453",thumb:"Images/2.webp"},
  {url:"https://www.tiktok.com/@m1l.aep/video/7373064927797464327",thumb:"Images/3.webp"},
  {url:"https://www.tiktok.com/@m1l.aep/video/7547332558493732103",thumb:"Images/4.webp"},
  {url:"https://www.tiktok.com/@m1l.aep/video/7580373800072629525",thumb:"Images/5.webp"}
 ],
 stats:{ // manual numbers — edit these whenever they change; set value:null to show "—"
  updated:"Nov 2026", // shown as "Updated …"; stats/history.js replaces it with the date of the newest data
  profile:"https://tiktok.com/@m1l.aep",
  items:[
   /* Shown only while stats/history.js has no data; the charts replace it otherwise */
   {icon:"followers",label:"Followers",value:349881}
  ],
  /* Chart data lives in stats/history.js, made from TikTok Studio exports: put the downloaded
     zips in stats/ and run  node scripts/tiktok-export.mjs  (see the top of that file). */
  history:[]
 },
 resourcesIntro:"Free comps, presets and two Discord servers. Take whatever helps your edits.",
 resources:[ // cards in the Resources section; featured:true makes a large card. tag is the small label (optional)
  {icon:"telegram",title:"Telegram Channel",desc:"Free football comps for your edits, shared in my Telegram channel.",cta:"Get free comps",tag:"Free",url:"https://t.me/milaepcommunity",featured:true},
  {icon:"payhip",title:"Editing presets",desc:"My editing presets, available on Payhip.",cta:"Browse presets",url:"https://payhip.com/milaep",featured:true},
  {icon:"discord",title:"Hana Discord",desc:"Join the community server.",cta:"Join Hana",url:"https://discord.gg/krnkPWnsBB"},
  {icon:"discord",title:"Haru Discord",desc:"Join the community server.",cta:"Join Haru",url:"https://discord.gg/ZszZEkXdnT"},
  {icon:"paypal",title:"Donate",desc:"Support my edits :)",cta:"Donate on PayPal",url:"https://paypal.me/muhammadzaidankamil"}
 ],
 closing:{title:"Enjoyed the edits?",text:"New edits land on TikTok first. For collabs or questions, email me."},
 socials:[{icon:"tiktok",label:"TikTok",url:"https://tiktok.com/@m1l.aep"},{icon:"instagram",label:"Instagram",url:"https://instagram.com/m1l.aep"}]
};
