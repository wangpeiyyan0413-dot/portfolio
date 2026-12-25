;(()=>{
function prepareFilm(video,name){
  if(video.dataset.managed)return;
  video.dataset.managed='1';
  const hd=video.getAttribute('src')||video.querySelector('source').getAttribute('src');
  const small='stream/'+name+'.mp4';
  const label=video.nextElementSibling?.querySelector('span,small');
  const title=label?.textContent;
  let light=constrainedLink(name==='jian'?9:4),tries=0,delay=0,resume=0,playing=false;
  const qualities=video.nextElementSibling?.querySelectorAll('[data-res]');
  function markQuality(){
    qualities?.forEach(b=>b.setAttribute('aria-pressed',light===(b.dataset.res==='light')));
  }
  qualities?.forEach(b=>b.onclick=()=>{
    if((b.dataset.res==='light')===light)return;
    const t=video.currentTime,go=!video.paused,rate=video.playbackRate;
    clear();tries=0;light=b.dataset.res==='light';resume=t;
    setFilm(t);video.playbackRate=rate;
    if(go)video.play().catch(()=>{});
  });
  markQuality();
  function setFilm(t){
    markQuality();
    if(title?.includes('1080p'))label.textContent=title.replace('1080p',light?'480p':'1080p');
    video.src=light?small:hd;
    if(t>0)video.currentTime=t;
  }
  function clear(){clearTimeout(delay);delay=0}
  function recover(failed){
    clear();
    if(tries>=2||!video.isConnected||video.closest('[hidden]')||(!failed&&(video.paused||video.readyState>=3)))return;
    const time=video.currentTime||resume,rate=video.playbackRate;
    const go=playing||!video.paused;
    tries++;
    if(failed)light=!light;else light=true;
    setFilm(time);video.playbackRate=rate;
    if(go)video.play().catch(()=>{});
  }
  function watch(){
    if(!delay&&!video.paused&&tries<2)delay=setTimeout(()=>recover(false),light?11500:4800);
  }
  video.addEventListener('play',()=>{playing=true;watch()});
  video.addEventListener('playing',clear);
  video.addEventListener('pause',()=>{if(!video.error)playing=false;clear()});
  video.addEventListener('waiting',watch);
  video.addEventListener('seeking',()=>{resume=video.currentTime;clear();watch()});
  video.addEventListener('timeupdate',()=>{if(!video.error&&video.readyState>=2)resume=video.currentTime});
  video.addEventListener('error',()=>recover(true));
  video.preload='metadata';
  if(light||!video.hasAttribute('src'))setFilm(0)
}

window.ModelRoom = (() => {
  const film = [
    ['shell','刻辞龟甲'], ['bronze','青铜方鼎'], ['bamboo','竹简'], ['stele','石碑'],
    ['gate','街坊门楼'], ['notice','市集告示牌'], ['notice2','木构告示牌'],
    ['oracle','甲骨文「人」'], ['inscription','金文「人」'], ['seal','小篆「人」'],
    ['clerical','隶书「人」'], ['cursive','草书「人」'], ['running','行书「人」'],
    ['regular','楷书「人」'], ['digital','数字「人」']
  ];
  const groups = {
    'work-5': ['wukong','dragon','crackle','skin','metal'],
    'work-6': ['tram','mech','cyber','case','container'],
    'work-7': ['hellboy','grenade','bat','skate','hat','fridge'],
    'work-8': ['sword']
  };
  const requests = new Map(), recentModels = new Map();
  const views = {shell:'12deg 80deg',bronze:'24deg 74deg',bamboo:'15deg 60deg',wukong:'-145deg 78deg',cyber:'14deg 81deg',fridge:'-30deg 81deg'};
  const studioViews = {
    wukong:['85deg 86deg',106], dragon:['43deg 76deg',77],
    crackle:['0deg 83deg',98], skin:['5deg 85deg',98], metal:['22deg 82deg',105],
    tram:['19deg 82deg',83], mech:['-76deg 84deg',86], cyber:['14deg 81deg',113],
    case:['22deg 64deg',106], container:['-27deg 72deg',106],
    hellboy:['-18deg 84deg',106], grenade:['-35deg 85deg',109],
    bat:['14deg 87deg',102], skate:['25deg 53deg',102], hat:['157deg 83deg',104],
    fridge:['70deg 85deg',105], sword:['176deg 88deg',110],
  };
  const studioExposure = 1.05;
  const rebuilt = new Set(['sword']);
  let active = null;
  let engine;
  function loadEngine() {
    if (!engine) engine = new Promise((resolve,reject) => {
      function boot(attempt){
      const script = document.createElement('script');
      script.src = 'human-imprint/viewer/model-viewer.js'+(attempt?'?retry='+attempt:'');
      script.onload = () => {
        const Viewer=customElements.get('model-viewer');
        if(!Viewer){script.onerror();return} Viewer.modelCacheSize=matchMedia('(pointer:coarse)').matches?1:2;
        resolve();
      };
      script.onerror = () => {
        script.remove();
        if(attempt<2){setTimeout(()=>boot(attempt+1),500*(attempt+1));return}
        engine=null;reject(Error('浏览器加载失败'));
      };
      document.head.append(script);
      }
      boot(0);
    });
    return engine;
  }
  const meshIndex = {"bamboo":[5482844,["f9ab9712ca338185fdb2f7413c04f6d0e106cceaf6501ef9805bac600adec568","14ad28b8db61c634f8f08e1c78347eceef5bf13e41ccca719379510c82ef7755"]],"bat":[4440252,["3fb9639ab41b2cb40b22ef29df270789f6b27b59850b4b963bb1eb56b2b573be"]],"bronze":[7146848,["76dea51abb8fa8046c150e39b126d5b89521e58ab4baab7d2820af8106032a52","3f8c99648a5b63ce45a214cf6053aaa0fa3ab11a62901b7902b565099f89ccad"]],"case":[1111404,["a698694a6f96f4f8825f7b566e67db232e80821682240f29370a0f0ce249d5ce"]],"clerical":[26892,["c713ddb03beb350d29c793e2bcf1008caf7379987da56c48f5d4b0c06d88d3ae"]],"container":[4391616,["7a520c9298a8943c46694050e2292b031d587017fbd928a7c1fab79f5b617955"]],"crackle":[27950848,["7f820fa96663db8727dfd7df8f39b3be317feb4109f0fa7a724b91d0b7be67d3","e7505455d776df66d66041730f5bf8b401ad7dfea4aa1208c01611f8e0e26ac1","b866938078a531063fdcf92fe18f86ef0b2560bc1856758a27921dc8a22f1783","bfab5aacd2c7114ba97904ab7a60e25c2a8b0e28d874dcac3ff960e91b26df6b","44ec7674daad6393a72c59483d7dfaf12c76e617af608b0b17648c3205554846","d652cbe50cd2ef5d993cec2b1c05ff48006531009c863d54292a9f14ee4d746c"]],"cursive":[28752,["03dee1e403f30e8819b8e18503020c9469a5b551b7a99fbd084a81e492206cc2"]],"cyber":[4759064,["e13f81149a6da0807ec05801b80825f61a10a878c65d87e98eff5c3f7e52e39c"]],"digital":[139672,["91ef504568920eb19625378486fc85f1c2f478149282c7260fd656c5b0934a6e"]],"dragon":[46106772,["1395e805d48b3bec1ef43837396e9551d7fa3d865a79fcf320291bbbc1aefff5","7d3b4db7b4df97983cdd7301e2f7b78959b34e5c22102addb0bb5ecf8d1f61f5","4bd6d16a7f11a2ba5288429f7348f14eddf1223734345e4d1f908a1c4f9f6d3b","a46570824448c5dbb00e8301a6ac2d9648a56a320b89d2b2674d0de5d9082511","4aa1e530ecfcf676b48335361274bcd31902ec186d78c86a4dbf4598c02b4072","a9d984708b7213246e670b7360958ed086659ece17c4490aef25bb8609601e66","bfd2a3756d0c200c28297ac444e0c06f684dbf95e68dceada6628ad3ba221e1f","ad1e6ec7ce25f20376934998489a5f1e5e03045d877aaef7d9173c17d2126e6f","a1969a74a03255432c461a27497ba90268a0789b5706cb9162f35459169b8320"]],"fridge":[221540,["d0524604293f3b65a198af8743cf07e85f35ee4aa596bb8ac15be184b82cf845"]],"gate":[1183892,["b5019d0315aafcd74f6478798b488f08a823cb0e80549b621a0f20cc5a9e9cba"]],"grenade":[4262516,["b0a37b748336353825450a44af6bf21be08fbccdbd4094a6564d2ac77822ed61"]],"hat":[6623032,["3ecf34d21575bf88cb67f016b63e79ba81c9399ef5fce2cc44799795410a3243","20de332d955348a720457d30184c92c695309badf3c05010e4c0fb4c1a301fb9"]],"hellboy":[17281364,["7425f0f43d615ec0a1d06aeb7ab0639a623d5bdf65596cefc0ad2ee552b77a6c","3bfc4e3881a78e2569a9185fa1ec554732b4e567c31af55040f857fe92cd9cb5","17623d582048303b98f71b7e0563906143557a72f3e4dbcfde8a1dd40a71c4d5","b755a99bf7dd6d50c947913e85bc53193d52fd2742ac4138f7f0aacb68d37e4e"]],"inscription":[37840,["22b7ad731c474222ccda93f154bc3078d01f7b3ee53d84b85936d33ff25a4f5e"]],"mech":[10148972,["ccf57cbca4f64a304a24e0cacc4eba3f097a4567f365373491756435b0764eba","ed517620ec7b8fcd9c0a8d398cc5a0b8ccdf2ca0cb3150b6f86cf7dbd47c27c4"]],"metal":[15956512,["720af9dea943cb953ce5260a84ac041fac82854a7fe896a6df83e5aa4b0aa735","176fce04cac6d01791eadcf070f69e4e67518ca5488f1c9a02ad16f8c2e4b628","87571e2625418b66ee38cb06e1f444e159b7f9304f8f541b0ac970274deeb432","6be3ccb2b26350da189fa3db97926b851fca128c492e398dae60371c1cf45375"]],"notice":[1477028,["0cc600e8570fa190469955ee953290e4806a7c91c4e5ec81b4fae12aa472da8b"]],"notice2":[2242384,["2f9b652a14b9479299a3642a1e1f33712b3442c8b62884c607cd44bb6c97ec6c"]],"oracle":[27648,["24378ddc2680ce11fd6b77dea51e535c80ef88f654ef8ca6fc63c49154a5b4f2"]],"regular":[26128,["87aa176dec342ccd30672cdffe86089502ad02a935b35ccfea4a29b7ce2b9751"]],"running":[72500,["d6b3f0be28fd230e50d13b9a37b30904bbb11dee034fffc86c81786136019008"]],"seal":[102444,["3bb7d9cb0ec1fc6ff21819f7f7ea4d232ca4c7a1b7ee37a34be7843494df6549"]],"shell":[5642076,["83721846ebee93b097d78374a6a700901ae344b780f8ffe8c5f1326b86f0ae93","6f8e9fc57e9b4ee42a1c2d3062fc8863f5624610dfaf76f6ef25318b6955fd52"]],"skate":[444016,["26c8f3e755eedd67ce25b806f9be70447198d2b96968b3d2e9a82988770807cf"]],"skin":[13448880,["421a06aefd320e4293c7d74c6f6d80bec726b1b4ea189580350207e47de9eb3b","ff2bf1a16cd70b9c19038265580efa1d1b0d4c8a007aaa2dd7ee4296c9c1d507","290988498e1d97757baa917aa213709f1676905aa15a6fe1a005fa6569c6b54d"]],"stele":[749596,["179cf90300920cacd8bc11cde2866a7808630672012747e6c7dd401ec9c6f10d"]],"sword":[2996732,["4fb0848c4ddd7dfc25999dc8a340bdb6dbd9e5ef71b637d14294fd5125047ed3"]],"terra-p1":[666484,["9f4aa6f5d43e00c82df6169225b15a67b5d38b9c235e0df1136a8301811c1d5f"]],"terra-p2":[539312,["aeafb786dcba62cbb6af24bdc998090061051c791e6c884e64a45d059483e12b"]],"terra-p3":[770544,["7ed27ac8ad38b302733ba4f8079d27aa119e3fa2defdb658e1a0bec30ddbecb9"]],"terra-v1":[6585972,["6c1413ee6425f7d29e19475e056fda5ad5a37e571f45975f84e2397e0ac8ca97","915cd3b875c6b92d64e0a6a42afd4de809d6c0dde5a4483588f15bd59dd55851"]],"terra-v2":[27097348,["4e224756d1e1b44ad88fe3cf01fe913d73c393b196da07bb25429b5e821fb7cc","df4190335b1459a77fa9d60cfff2fa135725b19cdd01dbf61005b65758f7d071","b7d5d811256fb2ae340c8b46e8584db7e11a3298dc9021cffb0fe55ea80da187","b94c5cfdc4dbf35b27532e41d80f7514a304fa039f255dcb05770ccfabcd241a","4c1a7df9ccfb8080e6e720d5ad26463db743182bc847227a489860e43cf87384","9266d38f8535cb2b54d8fed77a6b58d0b0264061d03f2dc0b6e6ce4ea8019c54"]],"terra-v3":[14354620,["940127c59e33ca64212e60143a9c25f4d5c725459f6aa8b3563901cc6a64ea7e","39332e60d3b8117518b321275a829ea9c309455ffd3aaaff0f627dee1dae116f","0c8a9a73e07ae0376bb23eb6af71e8b803156787949351186b5f469407a229b3"]],"terra-v4":[8349816,["3d273163c81b44aaf7d0f281c25ae6a093e0d0c296e7be23dbd32efe93808350","a07f7aca6e6c0d82e0704b740dc014af0e6b47f48bd6179e29cd7a12ea14c9da"]],"terra-v5":[15012352,["768d117346a51288b8f11a7e6d18048c61465aca0d373529bb6e95dd2182ad2d","ed37050efc071f29f32d78a8c334406f4fc23e90decacecf6902b29de6a28794","0f56c2106d5d1112515fdebd421428477a007b61a2307ae754c132b888783ea3"]],"terra-v6":[31185900,["6dc2ac3299be61028f20a9675f34ca59bac5957a6637474cc8e2f5ee52a03429","f7047628890fd7148365221534ae7f8501c1b0c5bb0f04c030496ad3f2ccf3cf","908a363e646300d74c0a31608dc369d672c0a21d3fb40eacf2356d63d5319aea","32ea2239ad48fd6e9d2046f5f430f756b612b5aa224fb7a918db250fdbd0d51d","f08ac0cae92b85432fc23922894566740c151aa427c126ccc4c0f9b2a6bd4800","732fd2a6fe870fdaf446276c143aea1d9fd89054f724ab07951fdbda27b2bb69"]],"tram":[14102996,["69f2fa0432bef1b732dd61a70bb28c21c64b4badf90707bdc17f2f67249df23d","63b13ed6835211f040c64bcb2ba1eeb6620cd5da8f81ae0c75d3808a0c2caba6","bf7c0422bc50dc9c6d9031c09fcdbbae7707b834c23fa2af5d43c0c7dd940099"]],"wukong":[13213900,["bdfe14c7816820c06955b01e5d2a10e966581ad384d4da422ea0c59d79e3e814","a1577bd928e0488b8599831add4400c1cb2b443e690d714c842d8150f60fefb8","482257d10f8c4a5eb3c3b492c2b1497f2f23fbf6314831e0c2497a7d47d1efb6"]]};
  // Each optional compressed block decodes to exactly the SHA-256 addressed GLB bytes.
  const packedBlocks = {"crackle_0":[0,1132434],"crackle_3":[0,1301865],"hat_1":[0,389273],"bronze_0":[0,1602967],"digital_0":[0,44148],"crackle_4":[4,1673712],"bamboo_0":[12,1738740],"seal_0":[0,34283],"container_0":[0,1471621],"bamboo_1":[0,88629],"dragon_5":[4,2015386],"bronze_1":[0,758374],"bat_0":[8,1805314],"hellboy_3":[4,657353],"skin_1":[4,2227344],"dragon_2":[4,2265774],"terra-v3_1":[4,2275894],"crackle_1":[0,2284929],"hellboy_2":[4,2289031],"grenade_0":[12,2023910],"skin_2":[4,1480855],"metal_2":[4,2620564],"terra-v6_2":[4,2654962],"terra-v3_0":[12,2674894],"tram_1":[4,2733530],"fridge_0":[0,116996],"metal_0":[4,2781263],"shell_1":[0,214412],"terra-v6_3":[4,2827503],"skin_0":[4,2856927],"shell_0":[4,2862325],"dragon_6":[4,2882600],"mech_1":[4,2807271],"metal_1":[0,3018283],"tram_0":[0,3042514],"wukong_0":[4,3150658],"hat_0":[4,3192672],"terra-v6_5":[4,3060324],"case_0":[0,698303],"terra-v6_4":[0,3296035],"terra-v5_0":[4,3328151],"dragon_1":[4,3377403],"terra-v2_0":[4,3404336],"terra-v2_1":[4,3454595],"terra-p3_0":[0,511834],"hellboy_1":[4,3593903],"terra-v5_1":[4,3629169],"dragon_3":[12,3645984],"mech_0":[12,3664596],"dragon_7":[4,3671207],"skate_0":[0,311148],"hellboy_0":[12,3764785],"crackle_5":[4,1247017],"dragon_8":[4,3045908],"dragon_4":[4,3848014],"terra-v1_1":[0,1067573],"terra-p2_0":[0,459812]};
  const studioJobs = new Map();
  function loadStudio(key){
    const name=key.startsWith('terra-v')?'clay':'studio';
    if(!studioJobs.has(name))studioJobs.set(name,(async()=>{
      for(let attempt=0;;attempt++){
        const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),14000);
        try{
          const r=await fetch('human-imprint/viewer/'+name+'.txt'+(attempt?'?retry='+attempt:''),{signal:ac.signal});
          if(!r.ok)throw Error();
          const data=await r.text();
          if(!data.startsWith('data:application/octet-stream;base64,Iz9SQ')||!data.endsWith('#'+name+'.hdr'))throw Error();
          return data;
        }catch(e){
          if(attempt===2){studioJobs.delete(name);throw e}
        }finally{clearTimeout(timer)}
      }
    })());
    return studioJobs.get(name)
  }
  // Keep a bounded, best-effort cache. Private mode or storage pressure must not block the viewer.
  let meshStorage,saveQueue=Promise.resolve();
  function storage(){
    return meshStorage??=Promise.resolve().then(()=>caches.open('wpy-mesh-v1')).catch(()=>null)
  }
  function rememberBlock(url,data){
    saveQueue=saveQueue.then(async()=>{
      const cache=await storage();if(!cache)return;
      await cache.put(url,new Response(data));
      const keys=await cache.keys();
      for(const k of keys.slice(0,Math.max(0,keys.length-20)))await cache.delete(k)
    }).catch(()=>{})
  }
  async function unpackBlock(bytes,step,length){
    const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const raw=await new Response(stream).arrayBuffer();
    if(raw.byteLength!==length)throw Error('压缩分段长度不符');
    if(!step)return raw;
    // Undo byte-plane shuffle, then undo unsigned deltas. No vertex quantization.
    const input=new Uint8Array(raw),out=new Uint8Array(length),rows=Math.floor(length/step);
    for(let col=0,p=0;col<step;col++)
      for(let j=0,dst=col;j<rows;j++,dst+=step)out[dst]=input[p++];
    out.set(input.subarray(rows*step),rows*step);
    const words=new DataView(out.buffer);
    for(let j=step;j<rows*step;j+=4)words.setUint32(j,words.getUint32(j,true)+words.getUint32(j-step,true),true);
    return out.buffer
  }
  async function loadMesh(key,signal,progress,room){
    const [length,hashes]=meshIndex[key],unit=5242880;
    const chunks=room.partial?.key===key?room.partial.chunks:new Array(hashes.length);
    room.partial={key,chunks};
    const path='human-imprint/meshes/'+key+'.glb?v='+hashes[0].slice(0,12);
    const verified=!!globalThis.crypto?.subtle;
    const loaded=Array.from(hashes,(_,i)=>chunks[i]?.byteLength||0);
    const stop=()=>{if(signal.aborted)throw new DOMException('取消','AbortError')};
    let next=0,last=-1,whole;
    function report(i,n,retry=false){
      loaded[i]=n;
      const pct=Math.min(99,Math.floor(loaded.reduce((a,b)=>a+b,0)*100/length));
      if(pct!==last||retry){progress(pct,retry);last=retry?-1:pct}
    }
    async function validate(buffer,i){
      if(buffer.byteLength!==Math.min(unit,length-i*unit))throw Error('长度不符');
      if(i===0){
        const header=new DataView(buffer);
        if(header.getUint32(0,true)!==0x46546c67||header.getUint32(8,true)!==length)throw Error('格式不符');
      }
      if(verified){
        const digest=await crypto.subtle.digest('SHA-256',buffer);
        const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
        if(hex!==hashes[i])throw Error('分段校验失败');
      }
    }
    async function part(i){
      stop();if(chunks[i]||whole)return;
      const start=i*unit,size=Math.min(unit,length-start);
      const id=hashes[i],storeKey=new URL('./stream/cache/'+id,document.baseURI).href;
      if(verified){
        try{
          const hit=await (await storage())?.match(storeKey);
          if(hit){
            const data=await hit.arrayBuffer();
            await validate(data,i);stop();chunks[i]=data;report(i,size);return
          }
        }catch(e){stop()}
      }
      const codec=verified&&typeof DecompressionStream==='function'&&packedBlocks[key+'_'+i];
      let packed=!!codec,offset=0,bytes;
      for(let round=0;round<5;round++){
        stop();if(whole)return;
        const ac=new AbortController(),cancel=()=>ac.abort();
        signal.addEventListener('abort',cancel,{once:true});
        let timer;
        const reset=()=>{clearTimeout(timer);timer=setTimeout(cancel,round<2?12000:22000)};
        const total=packed?codec[1]:length,first=packed?0:start,want=packed?total:size;
        const url=packed?'stream/mesh/'+id.slice(0,22)+'.bin':path;
        const headers=(offset||want<total)?{Range:'bytes='+(first+offset)+'-'+(first+want-1)}:{};
        let bad=false;
        try{
          reset();
          const res=await fetch(url+(round?(packed?'?':'&')+'r='+round:''),{
            headers,cache:round?'reload':'default',signal:ac.signal
          });
          if(!res.ok){bad=res.status===404||res.status===416;throw Error('请求失败')}
          if(res.status===200){
            offset=0;
            if(total>size){
              // Some static mirrors ignore Range. Validate every part before accepting the full file.
              const full=await res.arrayBuffer();
              if(full.byteLength!==length)throw Error('下载不完整');
              for(let j=0;j<hashes.length;j++){
                stop();await validate(full.slice(j*unit,(j+1)*unit),j)
              }
              whole=full;return
            }
          }else if(res.status!==206||res.headers.get('Content-Range')!=='bytes '+(first+offset)+'-'+(first+want-1)+'/'+total){
            bad=true;throw Error('响应位置不符')
          }
          if(!bytes||bytes.length!==want)bytes=new Uint8Array(want);
          function add(piece){
            if(offset+piece.byteLength>want){bad=true;throw Error('下载长度不符')}
            bytes.set(piece,offset);offset+=piece.byteLength;
            report(i,Math.floor(offset*size/want));reset()
          }
          if(res.body?.getReader){
            const reader=res.body.getReader();
            while(true){
              const {done,value}=await reader.read();
              if(done)break;add(value)
            }
          }else add(new Uint8Array(await res.arrayBuffer()));
          clearTimeout(timer);stop();
          if(offset!==want)throw Error('下载中断');
          bad=true;
          const data=packed?await unpackBlock(bytes,codec[0],size):bytes.buffer;
          await validate(data,i);stop();
          chunks[i]=data;if(verified)rememberBlock(storeKey,data);
          report(i,size);return
        }catch(e){
          cancel();stop();
          if(round===4)throw e;
          if(bad||offset===want||(packed&&round>=1)){offset=0;bytes=null;packed=false}
          report(i,Math.floor(offset*size/want),true);
          await new Promise(resolve=>setTimeout(resolve,250*2**round))
        }finally{
          clearTimeout(timer);signal.removeEventListener('abort',cancel)
        }
      }
    }
    async function pull(){
      while(!whole&&next<chunks.length)await part(next++)
    }
    await Promise.all(Array.from({length:constrainedLink()?2:3},pull));
    stop();room.partial=null;progress(100);
    return new Blob(whole?[whole]:chunks,{type:'model/gltf-binary'});
  }

  function deliver(key, data) {
    const job = requests.get(key);
    if (!job) return;
    if(key.startsWith('terra-')&&active?.key!==key){job.accept(null);return}
    if(Uint8Array.fromBase64){job.accept(new Blob([Uint8Array.fromBase64(data)],{type:'model/gltf-binary'}));return}
    const bin = atob(data);
    const bytes = new Uint8Array(bin.length);
    for (let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    job.accept(new Blob([bytes],{type:'model/gltf-binary'}));
  }
  function release() {
    const old=active;
    active=null;
    if (!old) return;
    old.token++;old.controller?.abort();
    old.element?.remove();
    if(old.url && !old.cached)URL.revokeObjectURL(old.url);
    for(const url of recentModels.values()) URL.revokeObjectURL(url);
    recentModels.clear();
  }
  function setupMiddlePan(stage, room) {
    let drag;
    stage.addEventListener('pointerdown', event=>{
      const viewer=room.element;
      if(!event.altKey || event.button!==1 || !viewer?.loaded) return;
      event.preventDefault();
      event.stopPropagation();
      const target=viewer.getCameraTarget();
      drag={id:event.pointerId,x:event.clientX,y:event.clientY,viewer,
        origin:[target.x,target.y,target.z]};
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('mesh-is-panning');
    },true);
    stage.addEventListener('pointermove', event=>{
      if(!drag || drag.id!==event.pointerId || drag.viewer!==room.element) return;
      event.preventDefault();
      event.stopPropagation();
      const {theta,phi,radius}=drag.viewer.getCameraOrbit();
      const metersPerPixel=2*radius*Math.tan(drag.viewer.getFieldOfView()*Math.PI/360)/stage.clientHeight;
      const horizontal=(event.clientX-drag.x)*metersPerPixel;
      const vertical=(event.clientY-drag.y)*metersPerPixel;
      const right=[Math.cos(theta),0,-Math.sin(theta)];
      const up=[-Math.sin(theta)*Math.cos(phi),Math.sin(phi),-Math.cos(theta)*Math.cos(phi)];
      const target=drag.origin.map((value,i)=>value-horizontal*right[i]+vertical*up[i]);
      drag.viewer.cameraTarget=target.map(value=>value+'m').join(' ');
      drag.viewer.jumpCameraToGoal();
    },true);
    function finish(event) {
      if(!drag || drag.id!==event.pointerId) return;
      drag=null;
      stage.classList.remove('mesh-is-panning');
    }
    stage.addEventListener('pointerup',finish,true);
    stage.addEventListener('pointercancel',finish,true);
    stage.addEventListener('lostpointercapture',finish);
    stage.addEventListener('auxclick',event=>{
      if(event.button===1 && event.altKey)event.preventDefault();
    },true);
  }
  function mount(host, items, first=items[0][0]) {
    release();
    host.innerHTML=`<div class="mesh-controls"><label>选择模型 <select aria-label="选择三维模型"></select></label><div class="mesh-tools">
      <button type="button" data-tool="in" aria-label="放大模型">＋</button>
      <button type="button" data-tool="out" aria-label="缩小模型">−</button>
      <button type="button" data-tool="reset">复位</button><button type="button" data-tool="screen">全屏</button></div></div>
      <p class="mesh-help">左键拖动旋转 · 滚轮或双指缩放 · Alt＋中键拖动、右键拖动或双指平移</p>
      <div class="mesh-stage"><div class="mesh-status" role="status"></div></div>
      <p class="mesh-note" hidden>网页材质的部分细节依据下方原作渲染图恢复。</p>`;
    const picker=host.querySelector('select');
    items.forEach(([id,label])=>picker.add(new Option(label,id)));
    const stage=host.querySelector('.mesh-stage'), status=host.querySelector('.mesh-status');
    if(host.id==='pit-mesh'){const exit=document.createElement('button');exit.className='clay-exit';exit.textContent='退出全屏　×';exit.onclick=()=>{if(document.fullscreenElement===stage)document.exitFullscreen();stage.classList.remove('clay-full')};stage.append(exit)}
    const note=host.querySelector('.mesh-note');
    if (host.id!=='pit-mesh' && !stage.requestFullscreen) host.querySelector('[data-tool="screen"]').hidden=true;
    const room={host,element:null,url:null,token:0};
    setupMiddlePan(stage,room);
    active=room;
    function home(el) {
      el.cameraTarget='auto auto auto';
      const key=picker.value;
      const [orbit,distance]=key.startsWith('terra-v')?['15deg 79deg',106]:key.startsWith('terra-p')?['32deg 49deg',88]:studioViews[key] || [views[key] || '24deg 75deg',105];
      el.cameraOrbit=orbit+' '+distance+'%';
      el.fieldOfView='30deg';
    }
    function retry(key,message){
      status.hidden=false;
      const b=document.createElement('button');
      b.type='button';b.className='mesh-retry';b.textContent='重新加载';
      b.onclick=()=>select(key);
      status.replaceChildren(message,b);
    }
    async function select(key) {
      room.controller?.abort();
      if(room.partial?.key!==key)room.partial=null;
      const controller=room.controller=new AbortController();
      const ticket=++room.token;room.key=key;
      picker.value=key;
      note.hidden=!rebuilt.has(key);
      room.element?.remove(); room.element=null;
      if(room.url && !room.cached) URL.revokeObjectURL(room.url);
      room.url=null;
      status.textContent='正在载入模型…';status.hidden=false;
      try {
        const cached=recentModels.get(key);
        if(!cached&&key.startsWith('terra-')){await new Promise(requestAnimationFrame);if(active!==room||ticket!==room.token||!host.isConnected)return}
        const [,blob,studio]=await Promise.all([loadEngine(),cached?null:loadMesh(key,controller.signal,(pct,again)=>{
          if(ticket!==room.token||controller.signal.aborted)return;
          status.textContent=again?'连接中断，正在重试… '+pct+'%':pct===100?'正在显示模型…':'正在载入模型… '+pct+'%';
        },room),loadStudio(key)]);
        if(active!==room || ticket!==room.token || !host.isConnected) return;
        const el=document.createElement('model-viewer');
        el.setAttribute('camera-controls','');el.setAttribute('interaction-prompt','none');
        el.setAttribute('touch-action','none');el.setAttribute('min-camera-orbit','auto 0deg 3%');
        el.setAttribute('max-camera-orbit','auto 180deg 450%');el.setAttribute('min-field-of-view','8deg');
        el.setAttribute('max-field-of-view','55deg');el.setAttribute('loading','eager');
        el.setAttribute('shadow-intensity','.55');el.setAttribute('shadow-softness','.9');
        el.setAttribute('alt',picker.selectedOptions[0].text+'，可自由旋转的三维模型');
        el.setAttribute('environment-image',studio);
        el.setAttribute('exposure',String(key.startsWith('terra-v') ? .84 : studioExposure));
        el.addEventListener('load',()=>{if(active!==room||room.token!==ticket)return;status.hidden=true;},{once:true});
        el.addEventListener('error',()=>{if(active!==room||room.token!==ticket)return;if(room.cached){recentModels.delete(key);URL.revokeObjectURL(room.url)}room.url=null;el.remove();room.element=null;retry(key,'暂时无法显示模型，请检查 WebGL 支持。');});
        room.url=cached||URL.createObjectURL(blob);
        room.cached=key.startsWith('terra-');
        if(room.cached){
          recentModels.delete(key);recentModels.set(key,room.url);
          if(recentModels.size>2){
            const first=recentModels.keys().next().value;
            URL.revokeObjectURL(recentModels.get(first));recentModels.delete(first)
          }
        }
        el.src=room.url;
        home(el);room.element=el;stage.prepend(el);if(key.startsWith('terra-v')){el.setAttribute('shadow-intensity','0');stage.dispatchEvent(new Event('meshready'))}
      } catch(error) {
        controller.abort();
        if(active===room && ticket===room.token)retry(key,'模型载入中断，请检查网络或文件。');
      }
    }
    picker.addEventListener('change',()=>select(picker.value));
    host.querySelector('.mesh-tools').addEventListener('click',event=>{
      const button=event.target.closest('[data-tool]'), el=room.element;
      if(!button||(!el?.loaded&&button.dataset.tool!=='screen'))return;
      if(button.dataset.tool==='screen'){if(host.id!=='pit-mesh'){stage.requestFullscreen().catch(()=>{});return}const expand=()=>{if(host.isConnected&&active===room)stage.classList.add('clay-full')};if(stage.requestFullscreen)stage.requestFullscreen().catch(expand);else expand();return}
      if(button.dataset.tool==='reset') {
        home(el); el.jumpCameraToGoal();return;
      }
      const {theta,phi,radius}=el.getCameraOrbit();
      const factor=button.dataset.tool==='in'?.78:1.28;
      el.cameraOrbit=theta+'rad '+phi+'rad '+(radius*factor)+'m';
      el.fieldOfView=Math.max(8,Math.min(55,el.getFieldOfView()*factor))+'deg';
      el.jumpCameraToGoal();
    });
    select(first);
    return {select};
  }
  function mountWork(body,w,piece=0) {
    const keys=groups[w.id];
    if(!keys) return;
    const section=document.createElement('section');
    section.className='portfolio-room';
    section.innerHTML='<h4>三维模型</h4><div class="mesh-room"></div>';
    body.firstElementChild.after(section);
    const items=keys.map((key,i)=>[key,w.galleryImages[i].title.replace(' · 整体立面','')]);
    const viewer=mount(section.querySelector('.mesh-room'),items,keys[piece]||keys[0]);
    body.querySelectorAll('figure[data-open-lb]').forEach((figure,i)=>{
      const button=document.createElement('button');
      button.type='button';button.className='mesh-entry';button.innerHTML='浏览三维模型 <x-ne aria-hidden="true">↗︎</x-ne>';
      button.setAttribute('aria-label','旋转查看'+items[Math.min(i,keys.length-1)][1]);
      button.addEventListener('click',e=>{
        e.stopPropagation();
        viewer.select(keys[Math.min(i,keys.length-1)]);
        section.scrollIntoView({block:'start'});section.querySelector('select').focus({preventScroll:true});
      });
      figure.append(button);
    });
  }
  const thresholdKeys={calm:'skin',anxious:'crackle',joyful:'metal'};
  const thresholdModels=[['skin','平静 · 自然皮肤'],['crackle','焦虑 · 裂纹表面'],['metal','愉悦 · 反光金属']];
  function mountThreshold(host,mood){return mount(host,thresholdModels,thresholdKeys[mood]);}
  return {mount,mountFilm(host,key){return mount(host,film,key);},mountThreshold,thresholdKey:mood=>thresholdKeys[mood],mountWork,deliver,release};
})();

const imprintMedia = {"story":[["分镜 01",[["board-1-01.jpg","分镜 01 · 画面 01"],["board-1-02.jpg","分镜 01 · 画面 02"],["board-1-03.jpg","分镜 01 · 画面 03"],["board-1-04.jpg","分镜 01 · 画面 04"],["board-1-05.jpg","分镜 01 · 画面 05"],["board-1-06.jpg","分镜 01 · 画面 06"],["board-1-07.jpg","分镜 01 · 画面 07"],["board-1-08.jpg","分镜 01 · 画面 08"],["board-1-09.jpg","分镜 01 · 画面 09"],["board-1-10.jpg","分镜 01 · 画面 10"],["board-1-11.jpg","分镜 01 · 画面 11"],["board-1-12.jpg","分镜 01 · 画面 12"],["board-1-13.jpg","分镜 01 · 画面 13"],["board-1-14.jpg","分镜 01 · 画面 14"],["board-1-15.jpg","分镜 01 · 画面 15"]]],["分镜 02",[["board-2-01.jpg","分镜 02 · 画面 01"],["board-2-02.jpg","分镜 02 · 画面 02"],["board-2-03.jpg","分镜 02 · 画面 03"],["board-2-04.jpg","分镜 02 · 画面 04"],["board-2-05.jpg","分镜 02 · 画面 05"],["board-2-06.jpg","分镜 02 · 画面 06"],["board-2-07.jpg","分镜 02 · 画面 07"],["board-2-08.jpg","分镜 02 · 画面 08"],["board-2-09.jpg","分镜 02 · 画面 09"],["board-2-10.jpg","分镜 02 · 画面 10"],["board-2-11.jpg","分镜 02 · 画面 11"],["board-2-12.jpg","分镜 02 · 画面 12"],["board-2-13.jpg","分镜 02 · 画面 13"],["board-2-14.jpg","分镜 02 · 画面 14"],["board-2-15.jpg","分镜 02 · 画面 15"]]],["分镜 03",[["board-3-01.jpg","分镜 03 · 画面 01"],["board-3-02.jpg","分镜 03 · 画面 02"],["board-3-03.jpg","分镜 03 · 画面 03"],["board-3-04.jpg","分镜 03 · 画面 04"],["board-3-05.jpg","分镜 03 · 画面 05"],["board-3-06.jpg","分镜 03 · 画面 06"],["board-3-07.jpg","分镜 03 · 画面 07"],["board-3-08.jpg","分镜 03 · 画面 08"],["board-3-09.jpg","分镜 03 · 画面 09"],["board-3-10.jpg","分镜 03 · 画面 10"],["board-3-11.jpg","分镜 03 · 画面 11"],["board-3-12.jpg","分镜 03 · 画面 12"]]]],"process":[["字形与场景建模",[["process-1-01.jpg","古代告示牌模型"],["process-1-02.jpg","古代告示牌模型2"],["process-1-03.jpg","古代街坊大门"],["process-1-04.jpg","古代街坊大门2"],["process-1-05.jpg","各个时期的人字模型"],["process-1-06.jpg","所有古代告示牌模型"],["process-1-07.jpg","报幕模型"],["process-1-08.jpg","报幕模型 (2)"],["process-1-09.jpg","甲骨模型"],["process-1-10.jpg","石碑模型"],["process-1-11.jpg","竹简模型"],["process-1-12.jpg","竹简模型2"],["process-1-13.jpg","青铜鼎模型"]]],["材质制作",[["process-2-01.jpg","古代告示牌材质制作"],["process-2-02.jpg","古代告示牌模型2材质制作"],["process-2-03.jpg","石碑材质制作"],["process-2-04.jpg","青铜鼎材质制作"]]],["TouchDesigner 节点与效果",[["process-3-01.jpg","制作截图 1"],["process-3-02.jpg","制作截图 2"],["process-3-03.jpg","制作截图 3"],["process-3-04.jpg","制作截图 4"],["process-3-05.jpg","制作截图 5"],["process-3-06.jpg","制作截图 6"],["process-3-07.jpg","制作截图 7"],["process-3-08.jpg","制作截图 8"],["process-3-09.jpg","制作截图 9"]]]]};
    function renderImprint(body, work) {
      const dir = "human-imprint/";
      const tabs = [["intro", "作品介绍"], ["models", "模型展示"], ["screen", "视频放映"]];
      const acts = [
        {name:"起源", writing:"甲骨文与金文", model:"shell", object:"刻辞龟甲", time:51, desc:"分镜把早期的“人”画成侧身而立的剪影。成片先让观众看清龟甲的弧度和裂纹，再让一束暖光沿刻痕游走。字由一道凹下去的线，变成悬在暗处的发光轮廓，随后落在青铜方鼎的器壁上。", plan:"以侧身人形引出甲骨刻辞", shot:"光点在龟甲表面聚成字形"},
        {name:"规范", writing:"小篆与隶书", model:"bamboo", object:"竹简", time:121, desc:"小篆的两笔被拉长，落进并排铺开的竹简。分镜用一道道竖线预留竹片的位置；成片让竹节的间距和笔画的弧度同时显现。到了街巷里的告示牌，同一个字有了新的读者，书写也从器物上的铭刻走进公共空间。", plan:"以纵向分栏安排竹简上的字", shot:"竹纹与小篆的长线条相遇"},
        {name:"流动", writing:"草书、行书与楷书", model:"stele", object:"石碑", time:164, desc:"这一幕把注意力移到手的速度。分镜里向外挑出的线条交代了落笔方向；成片让黑色粒子顺着这个方向流动，浓处成笔，淡处像墨渗进纸里。当楷书落在石碑上，镜头重新停住，观众可以比较流动的笔势和刻定的字形。", plan:"用线条的方向标记行笔", shot:"粒子在浅色背景上拖出墨迹"},
        {name:"变革", writing:"数字字形与粒子", model:"digital", object:"数字字形", time:211, desc:"分镜以数字和点阵包围手写的“人”，把屏幕设想为新的书写表面。成片让历代字形在同一片流场中相聚，随即瓦解为光点。结尾处，曾经靠两笔辨认的“人”逐渐失去边界，留下运动的轨迹，回应片名《人迹》。", plan:"点阵、数字与字形叠合", shot:"不同年代的“人”汇入粒子流"}
      ];
      body.innerHTML = `
        <article class="imprint" aria-labelledby="imprint-title">
          <header class="imprint-head">
            <div class="imprint-heading"><h3 id="imprint-title" tabindex="-1">${work.title}</h3><span>${work.year} · 个人数字影像 · 王沛岩</span></div>
            <div class="imprint-tabs" role="tablist" aria-label="《人迹》作品内容">
              ${tabs.map(([id, label], i) => `<button type="button" role="tab" id="imprint-tab-${id}" aria-controls="imprint-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join("")}
            </div>
          </header>
          <section class="imprint-panel" role="tabpanel" id="imprint-intro" aria-labelledby="imprint-tab-intro" tabindex="0">
            <header class="trace-film"><img src="human-imprint/screening.jpg" alt="A hand formed by luminous particles"><div><span>EXPERIMENTAL FILM　 /　 2025</span><strong>Human<br><i>Imprint</i></strong><span>BY WANG PEIYAN</span></div></header>
            <div class="imprint-essay"><h4>一个“人”字的行程</h4>
            <div><p>汉字的演变不仅仅是文字形式的变化，更如同一面镜子，反映了人类文明、思维方式与社会结构。汉字在漫长的发展过程中形成了独特的书法艺术和文化传统，其演变过程不仅体现了个人的智慧，也见证了整个民族的集体记忆与身份认同。每个时代、每种书体都反映了当时的审美观念与社会风尚；正如人类社会在传统与创新之间寻找平衡，汉字也在不断适应新的文化需求与传播方式中持续演化。</p>
            <p>本影像是一部以“人”字为核心要素的实验性作品，运用了TouchDesigner的实时生成与动态视觉技术，视觉化呈现“人”字从象形文字演变为现代数字字体的过程。通过这一过程，隐喻人类在传统与创新之间实现平衡的状态。本影像结合抽象与具象的表达方式，展现“人”字如何超越文字符号，成为承载文化记忆的媒介。</p></div></div>
            <div class="imprint-chapters"><h4>四幕分镜与成片</h4><div class="act-menu" aria-label="选择影片章节">${acts.map((act,i)=>`<button type="button" data-act="${i}" aria-pressed="${!i}">${act.name}</button>`).join("")}</div><div class="act-story"></div></div>
            <div class="imprint-archive" data-media="story"><h4>完整分镜</h4></div>
            <div class="imprint-process"><figure><img loading="lazy" src="${dir}chapters/bronze-material.jpg" alt="制作工程中青铜鼎的表面材质与纹饰"><figcaption>制作过程 · 青铜鼎的材质调试</figcaption></figure><div><h4>从模型表面到粒子</h4><p>创作先在三维空间里确定器物的轮廓，再处理表面纹样和光照。以方鼎为例，两耳、四足和器壁给粒子的聚散提供了清晰的形体参照，即使画面逐渐变疏，观众仍能辨认出鼎的姿态。</p><p>TouchDesigner 承担字形的实时生成和粒子运动。粒子沿笔画聚拢时，书写有了方向；粒子离开表面时，器物与字的边界随之松开。四幕靠这些运动衔接起来。</p></div></div>
            <div class="imprint-archive" data-media="process"><h4>完整制作过程</h4></div>
          </section>
          <section class="imprint-panel" role="tabpanel" id="imprint-models" aria-labelledby="imprint-tab-models" tabindex="0" hidden>
            <div class="mesh-room" id="imprint-room"></div>
          </section>
          <section class="imprint-panel" role="tabpanel" id="imprint-screen" aria-labelledby="imprint-tab-screen" tabindex="0" hidden>
            <video class="imprint-player" aria-label="《人迹》完整影片" controls playsinline preload="none" poster="${dir}screening.jpg">
              <source src="${dir}human-imprint.mp4" type="video/mp4">
            </video>
            <div class="imprint-screen-meta"><small>正片 · 4 分 10 秒 · 1080p</small><a class="text-link" href="${dir}human-imprint.mp4" target="_blank" rel="noopener">单独打开影片 <x-ne aria-hidden="true">↗︎</x-ne></a></div>
          </section>
        </article>`;
      const buttons = [...body.querySelectorAll('[role="tab"]')];
      const player = body.querySelector("video");
      let filmRoom;
      function selectTab(active,model) {
        for (const button of buttons) {
          const selected = button === active;
          button.setAttribute("aria-selected", String(selected));
          button.tabIndex = selected ? 0 : -1;
          document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
        }
        if (active.id !== "imprint-tab-screen") player.pause();else prepareFilm(player,'human-imprint');
        if (active.id === "imprint-tab-models") {
          if (!filmRoom) filmRoom=ModelRoom.mountFilm(body.querySelector('#imprint-room'),model);
          else if (model) filmRoom.select(model);
        }
        body.scrollTop=0;
      }
      function renderAct(i) {
        const a=acts[i], n=i+1;
        body.querySelectorAll('[data-act]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        const area=body.querySelector('.act-story');
        area.innerHTML=`<h5>${a.writing}</h5><div class="act-pair"><figure><img src="${dir}chapters/plan-${n}.jpg" alt="${a.plan}"><figcaption>分镜草图 · ${a.plan}</figcaption></figure><figure><img src="${dir}chapters/act-${n}.jpg" alt="${a.shot}"><figcaption>正片画面 · ${a.shot}</figcaption></figure></div><p>${a.desc}</p><div class="act-actions"><button type="button" data-watch>▶ 观看这个镜头 · ${Math.floor(a.time/60)}:${String(a.time%60).padStart(2,'0')}</button><button type="button" data-inspect>旋转查看${a.object} <x-ne aria-hidden="true">↗︎</x-ne></button></div>`;
        area.querySelector('[data-inspect]').onclick=()=>{selectTab(buttons[1],a.model);buttons[1].focus({preventScroll:true});};
        area.querySelector('[data-watch]').onclick=()=>{
          selectTab(buttons[2]); buttons[2].focus({preventScroll:true});
          player.currentTime=a.time;
          player.play().catch(()=>{});
        };
      }
      body.querySelectorAll('[data-act]').forEach((b,i)=>b.onclick=()=>renderAct(i));
      renderAct(0);
      for (const shelf of body.querySelectorAll('[data-media]')) {
        for (const [heading,images] of imprintMedia[shelf.dataset.media]) {
          const group=document.createElement('details');
          group.open=true;
          group.innerHTML=`<summary>${heading} <span>${images.length} 张</span></summary><div class="production-grid">${images.map(([file,caption])=>`<figure><button type="button" data-full="${file}" aria-label="放大查看${caption}"><img loading="lazy" decoding="async" alt="${caption}" src="${dir}complete/${file}"></button><figcaption>${caption}</figcaption></figure>`).join("")}</div>`;
          shelf.append(group);
        }
        shelf.addEventListener('click',event=>{
          const image=event.target.closest('[data-full]');
          if(image) openImgLightbox(dir+'complete/'+image.dataset.full,image.querySelector('img').alt);
        });
      }
      buttons.forEach((button, index) => {
        button.addEventListener("click", () => selectTab(button));
        button.addEventListener("keydown", event => {
          const destinations = {ArrowRight: (index + 1) % 3, ArrowLeft: (index + 2) % 3, Home: 0, End: 2};
          if (!(event.key in destinations)) return;
          event.preventDefault();
          const next = buttons[destinations[event.key]];
          selectTab(next);
          next.focus();
        });
      });
    }

    function renderThreshold(body) {
      const root='threshold/';
      const tabs=[['intro','作品介绍'],['states','手势交互'],['models','模型展示'],['process','制作过程'],['screen','视频放映']];
      const moods=[
        {key:'calm',title:'平静',move:'双手离开感应区',time:121,copy:'手离开感应区，面孔恢复完整，双眼自然睁开。浅色波纹缓慢流过背景，声音也归于平稳。'},
        {key:'anxious',title:'焦虑',move:'握拳或向下压',time:134,copy:'紧握与下压象征约束和抵抗。眉心收紧，面部出现裂纹。暗红色的粒子从裂隙向外扩散，声音变得急促。'},
        {key:'joyful',title:'愉悦',move:'张开手掌或向上托举',time:161,copy:'手掌舒展、向上抬起时，面孔放松下来。皮肤泛起金属光泽，明亮的彩色粒子在周围流动，声音逐渐舒缓。'},
      ];
      const steps=[
        ['感应与识别','Leap Motion 2 捕捉手指关节、掌心朝向与移动方向，供程序识别手势。','sensor','Leap Motion 2 传感器'],
        ['头像与材质','使用 Blender、ZBrush 和 Substance Painter 制作头像、皮肤、裂纹与金属反光，再搭建三种情绪的视觉参数。','prototype-heads','三种头像模型及灰模形体'],
        ['声画反馈','TouchDesigner 根据手势数据调整表情、粒子密度、波形和声音。测试中对照追踪输入与电脑画面，校准切换阈值。','sensor-test','现场手势测试'],
      ];
      const diagrams=[
        ['gesture-open','掌心张开与上托'],['gesture-fist','握拳与下压'],
        ['node-anxious','焦虑状态 · 裂纹与粒子'],['node-joyful','愉悦状态 · 色彩与轨迹'],['node-calm','平静状态 · 头像与背景'],
        ['node-tracking','手部数据采集'],['node-sound-map','声画数据映射'],['node-merged','状态与节点整合'],
      ];
      const stamp=time=>String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0');
      const imageButton=(file,alt)=>`<button type="button" data-threshold-image aria-label="放大${alt}"><img loading="lazy" decoding="async" src="${root}${file}.webp" alt="${alt}"></button>`;
      const panel=id=>`class="threshold-panel" role="tabpanel" id="threshold-${id}" aria-labelledby="threshold-tab-${id}" tabindex="0" ${id==='intro'?'':'hidden'}`;
      body.innerHTML=`<article class="threshold" aria-labelledby="threshold-title">
        <header class="threshold-head">
          <div class="threshold-heading">
            <h3 id="threshold-title" tabindex="-1">阈限之间</h3>
            <span>2025 · 交互装置 · WBP Team</span>
          </div>
          <div class="threshold-tabs" role="tablist" aria-label="《阈限之间》作品内容">
            ${tabs.map(([id,label],i)=>`<button type="button" role="tab" id="threshold-tab-${id}" aria-controls="threshold-${id}" aria-selected="${!i}" tabindex="${i?-1:0}">${label}</button>`).join('')}
          </div>
        </header>
        <section ${panel('intro')}>
          <div class="threshold-hero">
            <div class="threshold-lead">
              <p class="threshold-english" lang="en">Threshold&nbsp;·<br><em>Between</em></p>
              <p class="threshold-tagline">用手势看见后人类焦虑</p>
              <button type="button" class="threshold-link" data-threshold-open="screen">观看装置演示 <span aria-hidden="true"><x-ne aria-hidden="true">↗︎</x-ne></span></button>
            </div>
            <div class="threshold-triptych" role="group" aria-label="选择面孔，查看对应的手势与情绪">
              <svg class="threshold-orbits" viewBox="0 0 660 420" aria-hidden="true" fill="none" stroke="currentColor">
                <ellipse cx="330" cy="210" rx="187" ry="187" stroke-dasharray="1 5" />
                <ellipse cx="330" cy="210" rx="171" ry="171"/>
                <ellipse cx="330" cy="210" rx="324" ry="107" transform="rotate(-13 330 210)"/>
                <path d="M330 6v408M0 210h660" stroke-dasharray="4 6"/>
                <path d="M330 10v27m0 346v27M6 200v20m648-20v20" stroke-width="2"/>
              </svg>
              ${[moods[2],moods[0],moods[1]].map(m=>`<button type="button" data-face="${m.key}" aria-label="查看${m.title}状态的手势交互"><img loading="lazy" src="${root}portrait-${m.key}.webp" alt=""><span>${m.title} <x-ne aria-hidden="true">↗︎</x-ne></span></button>`).join('')}
            </div>
          </div>
          <div class="threshold-concept">
            <h4>当身体可以被计算</h4>
            <div><p>《阈限之间》从「后人类焦虑」出发，探讨当人工智能和数字技术改变人对身体、身份和自我感知的理解时，那些难以言说的不确定感。作品选择一张性别特征弱化的面孔，把焦虑、平静与愉悦转化为可以观察的表情、材质、粒子与声音变化。</p>
            <p>观众把手伸向 Leap Motion 2，装置利用手部追踪数据，在 TouchDesigner 中实时切换头像状态。手掌可以张开、紧握、抬起或下压，动作和声音共同决定面孔如何变化。手离开感应区时，装置回到平静。</p></div>
          </div>
        </section>
        <section ${panel('states')}>
          <div class="threshold-moods" role="group" aria-label="切换情绪画面">
            ${moods.map((m,i)=>`<button type="button" data-mood="${m.key}" aria-pressed="${!i}"><span aria-hidden="true">0${i+1}</span>${m.title}</button>`).join('')}
          </div>
          <div class="threshold-state" data-state="calm">
            <figure><button type="button" data-threshold-image aria-label="放大情绪画面"><img alt=""></button></figure>
            <div class="threshold-state-copy">
              <div aria-live="polite" aria-atomic="true"><p data-gesture></p><h4 data-mood-title></h4><p data-mood-copy></p></div>
              <div class="threshold-actions">
                <button type="button" class="threshold-link" data-watch-mood>观看演示 <span data-mood-time></span> <x-ne aria-hidden="true">↗︎</x-ne></button>
                <button type="button" class="threshold-link" data-threshold-open="models">查看对应模型 <x-ne aria-hidden="true">↗︎</x-ne></button>
              </div>
            </div>
          </div>
        </section>
        <section ${panel('models')}>
          <div id="threshold-room" class="mesh-room"></div>
          <button type="button" class="threshold-link" data-threshold-open="states">查看对应手势 <x-ne aria-hidden="true">↗︎</x-ne></button>
        </section>
        <section ${panel('process')}>
          <h4>从手部追踪到实时反馈</h4>
          <div class="threshold-process-grid">
            ${steps.map(([title,copy,img,alt],i)=>`<figure>${imageButton(img,alt)}<figcaption><h5><span>0${i+1}</span>${title}</h5><p>${copy}</p></figcaption></figure>`).join('')}
          </div>
          <details class="threshold-nodes" open>
            <summary>手势图示与 TouchDesigner 节点</summary>
            <div class="threshold-node-grid">
              ${diagrams.map(([key,label])=>`<figure>${imageButton(key,label)}<figcaption>${label}</figcaption></figure>`).join('')}
            </div>
          </details>
        </section>
        <section ${panel('screen')}>
          <video class="imprint-player" controls playsinline preload="none" aria-label="《阈限之间》完整演示" poster="${root}cover.webp"><source src="${root}demonstration.mp4" type="video/mp4"></video>
          <div class="threshold-screen-meta"><span>装置演示 · 5 分 05 秒 · 1080p</span><a href="${root}demonstration.mp4" target="_blank" rel="noopener">单独打开影片 <x-ne aria-hidden="true">↗︎</x-ne></a></div>
          <div class="threshold-chapters" role="group" aria-label="跳转至对应的演示片段">
            ${moods.map(m=>`<button type="button" class="threshold-link" data-chapter="${m.key}">${m.title} <span>${stamp(m.time)}</span></button>`).join('')}
          </div>
          <p class="threshold-end-credit">创作团队　王沛岩、<span lang="ko">만자건</span>（WBP Team）</p>
        </section>
      </article>`;
      const project=body.querySelector('.threshold');
      const player=project.querySelector('video');
      const tabButtons=[...project.querySelectorAll('[role="tab"]')];
      const moodButtons=[...project.querySelectorAll('[data-mood]')];
      const room=project.querySelector('#threshold-room');
      const stateBox=project.querySelector('.threshold-state');
      const moodImage=stateBox.querySelector('img');
      const byKey=key=>moods.find(m=>m.key===key);
      let current=moods[0],active='intro';
      function showMood(mood) {
        current=mood;
        moodButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mood===mood.key)));
        stateBox.dataset.state=mood.key;
        moodImage.src=root+'demo-'+mood.key+'.webp';
        moodImage.alt=mood.title+'状态的装置演示画面';
        stateBox.querySelector('[data-gesture]').textContent=mood.move;
        stateBox.querySelector('[data-mood-title]').textContent=mood.title;
        stateBox.querySelector('[data-mood-copy]').textContent=mood.copy;
        stateBox.querySelector('[data-mood-time]').textContent=stamp(mood.time);
      }
      function selectTab(id) {
        if(active==='models' && id!=='models') {
          ModelRoom.release();
          room.replaceChildren();
        }
        if(id!=='screen')player.pause();else prepareFilm(player,'threshold');
        tabButtons.forEach((button,index)=>{
          const selected=tabs[index][0]===id;
          button.setAttribute('aria-selected',String(selected));
          button.tabIndex=selected?0:-1;
          project.querySelector('#'+button.getAttribute('aria-controls')).hidden=!selected;
          if(selected)button.focus({preventScroll:true});
        });
        if(id==='models' && active!=='models')ModelRoom.mountThreshold(room,current.key);
        if(id==='process')project.querySelectorAll('#threshold-process img').forEach(image=>{image.loading='eager';});
        active=id;
        body.scrollTop=0;
      }
      function playMood(mood) {
        showMood(mood);
        if(active!=='screen')selectTab('screen');
        else body.scrollTop=0;
        player.currentTime=mood.time;
        player.play().catch(()=>{ /* Native controls remain available if playback needs a gesture. */ });
      }
      showMood(current);
      room.addEventListener('change',event=>{
        if(event.target.matches('select'))showMood(moods.find(m=>ModelRoom.thresholdKey(m.key)===event.target.value));
      });
      tabButtons.forEach((button,i)=>{
        button.addEventListener('click',()=>selectTab(tabs[i][0]));
        button.addEventListener('keydown',event=>{
          const n=tabs.length;
          const k={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[event.key];
          if(k===undefined || event.ctrlKey || event.altKey || event.metaKey)return;
          event.preventDefault();
          selectTab(tabs[k][0]);
        });
      });
      project.addEventListener('click',event=>{
        const button=event.target.closest('button');
        if(!button)return;
        const data=button.dataset;
        if(data.thresholdOpen)selectTab(data.thresholdOpen);
        if(data.face){showMood(byKey(data.face));selectTab('states');}
        if(data.mood)showMood(byKey(data.mood));
        if(data.chapter)playMood(byKey(data.chapter));
        if(button.hasAttribute('data-watch-mood'))playMood(current);
        if(button.hasAttribute('data-threshold-image')){
          const image=button.querySelector('img');
          openImgLightbox(image.src,image.alt);
        }
      });
    }

function renderTerracotta(body) {
  body.terraCleanup?.();
  const dir='terracotta/';
  const tabs=[['intro','作品介绍'],['design','界面设计'],['models','模型展示'],['screen','视频放映']];
  const models=[[33,42,'立射俑'],[43,44,'将军俑'],[41,40,'跪射俑'],[37,36,'执戟俑'],[39,38,'牵马俑'],[35,34,'战车俑']];
  const sets=[
    ['复色创作','从陶土到彩绘','选俑后可对照陶色和彩色，调整光线，或在历史颜料与现代材质两套工具间切换。最后选定打印材料和包装。',[[22570,69,'选择陶俑'],[22571,70,'三维观察'],[22573,71,'历史颜料'],[22574,72,'现代材质'],[22572,68,'打印与包装']]],
    ['初次使用','从一枚图标开始','将俑身与调色板并置，组成应用标志。登录之后，迎面而来的彩绘俑群点出应用的主题。',[[22529,58,'启动画面'],[22568,62,'手机登录'],[47,61,'密码登录'],[22569,59,'注册'],[49,60,'找回密码'],[18,63,'欢迎页']]],
    ['历史科普','一尊陶俑的一生','在时间轴上追溯秦陵的营建，了解制陶工艺，再对照出土现场与修复后的影像。',[[22528,66,'科普首页'],[100,67,'秦陵营建'],[10,64,'制作工艺'],[101,65,'修复对比']]],
    ['作品社区','分享另一种想象','从作品墙进入细节，查看创作说明。发布时，创作者可为自己的彩绘方案命名并添加标签。',[[22575,74,'作品墙'],[22576,73,'发布作品'],[9,75,'作品详情']]],
    ['四格摄影','与秦俑合一张影','选择模型与角度，拍摄后调整画面风格，把不同瞬间组合为一张四格照片。',[[12,77,'选择模型'],[31,78,'拍摄'],[32,76,'效果选择'],[52,null,'四格成片']]],
    ['延伸探索','当秦俑走出展柜','考古问答、AR 上色与俑坑布阵把观赏的尺度从一尊俑延伸到整个场景。',[[22579,81,'考古助手'],[22577,79,'AR 上色'],[22578,80,'俑坑布阵']]],
    ['个人中心','保留每次尝试','在个人页回看作品和收藏，工作记录将探索与创作分开，方便再次找到先前的尝试。',[[53,82,'我的作品'],[54,83,'编辑资料'],[55,84,'工作记录'],[19,85,'账户设置']]]
  ];
  const arrow='<svg viewBox="0 0 28 16" width="28" height="16" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M0 8h26m-7-7 7 7-7 7"/></svg>';
  body.innerHTML=`
  <article class="terra" aria-labelledby="terra-title">
    <header class="terra-head">
      <div class="terra-brand"><img alt="" src="${dir}emblem.png"><h3 id="terra-title" tabindex="-1" aria-label="俑彩千年，移动应用设计">移动应用设计</h3></div>
      <div class="terra-tabs" role="tablist" aria-label="俑彩千年作品内容">
      ${tabs.map(([id,name],i)=>`<button type="button" role="tab" id="terra-tab-${id}" aria-controls="terra-${id}" aria-selected="${!i}" tabindex="${i?-1:0}">${name}</button>`).join('')}
      </div>
    </header>
    <section role="tabpanel" id="terra-intro" aria-labelledby="terra-tab-intro" tabindex="0">
      <div class="terra-hero">
        <div class="terra-copy">
          <h4>俑彩千年</h4>
          <div class="terra-en" lang="en">Millennial Colors of<br>the Terracotta Warriors</div>
          <p>在博物馆里，我们熟悉的是陶土的褐色。两千多年前，秦俑的衣襟与铠甲却有着鲜明的色彩。《俑彩千年》把复色的画笔交到观众手中，让人从一片甲、一抹红开始，重新认识秦俑。</p>
          <button type="button" class="terra-link" data-terra-go="1">查看界面设计 ${arrow}</button>
        </div>
        <button type="button" class="terra-sample" data-terra-go="1" aria-label="查看完整应用界面"><img src="${dir}ui/22529.png" alt="俑彩千年应用启动页，陶俑与调色板标志"></button>
      </div>
      <div class="terra-cabinet">
        <div class="terra-story"><div><h4>同一尊俑，两种面貌</h4><p>在同一视角下对照模型的陶土质感和复色设想。点选任一件，看看颜色如何改变对服饰、姿态与身份的感受。</p></div>
        <button type="button" class="terra-link" data-terra-all>全部复色 ${arrow}</button></div>
        <div class="terra-row">${models.map(([s,t,name],i)=>`<button type="button" data-terra-model aria-label="切换${name}的复色效果" aria-pressed="false"><span class="terra-plinth"><img loading="lazy" src="${dir}app/${s}.png" alt=""><img loading="lazy" src="${dir}app/${t}.png" alt=""></span><span>${name}</span></button>`).join('')}</div>
      </div>
    </section>

    <section role="tabpanel" id="terra-design" aria-labelledby="terra-tab-design" tabindex="0" hidden>
      <div class="terra-catalog">
        <div class="terra-categories" role="group" aria-label="选择界面流程">${sets.map(([name],i)=>`<button type="button" aria-pressed="${!i}" data-set="${i}">${name}</button>`).join('')}</div>
        <div class="terra-story">
          <div aria-live="polite"><h4></h4><p></p></div>
          <div class="terra-modes" role="group" aria-label="选择设计阶段"><button type="button" data-mode="0" aria-pressed="true">视觉稿</button><button type="button" data-mode="1" aria-pressed="false">线框稿</button></div>
        </div>
        <div class="terra-gallery"></div>
      </div>
    </section>
    <section role="tabpanel" id="terra-models" aria-labelledby="terra-tab-models" tabindex="0" hidden>
      <div class="clay-top"><div><h3>秦俑复原</h3></div><button data-shelf="pits">查看三座俑坑 ↓</button></div>
      <div class="terra-lineup">${models.map(([a,b,label],i)=>`<button data-statue="${i}" aria-pressed="false"><img loading="lazy" src="${dir}app/${b}.png" decoding="async" alt="">${label}</button>`).join('')}</div>
      <div id="pit-live" hidden><button data-close-pit>返回秦俑 ↑</button><div id="pit-mesh"></div></div>
      <div class="clay-top" id="pit-head"><div><h3>兵马俑坑</h3></div><button data-shelf="top">返回秦俑 ↑</button></div>
      <div class="clay-pits">${['一号坑','二号坑','三号坑'].map((label,i)=>`<button data-pit="${i}" aria-pressed="false"><span><img loading="lazy" decoding="async" src="revision/pits.png" alt="${label}"></span><span>${label}　 /　 旋转查看 <x-ne aria-hidden="true">↗︎</x-ne></span></button>`).join('')}</div>
    </section>

    <section role="tabpanel" id="terra-screen" aria-labelledby="terra-tab-screen" tabindex="0" hidden>
      <video controls preload="none" playsinline poster="${dir}poster.png" src="${dir}film.mp4" aria-label="俑彩千年应用演示影片"></video>
      <div class="terra-film-meta"><span>应用演示　·　3 分 08 秒</span><a href="${dir}film.mp4" target="_blank" rel="noopener">单独打开影片 <x-ne aria-hidden="true">↗︎</x-ne></a></div>
    </section>
  </article>`;
  const q=s=>body.querySelector(s),qa=s=>Array.from(body.querySelectorAll(s));
  const buttons=qa('.terra-tabs button'), player=q('#terra-screen video');
  let collection=0,mode=0,shown=false;
  const pitLive=q('#pit-live'),host=q('#pit-mesh'),pitButtons=qa('[data-pit]'),figures=qa('[data-statue]')
  const figureRows=figures.map((b,j)=>['terra-v'+(j+1),models[j][2]]),pitRows=pitButtons.map((b,j)=>['terra-p'+(j+1),['一号坑','二号坑','三号坑'][j]])
  let claycurrent=1,restored=true,claymode=null
  function showAt(el){
    body.scrollTop+=el.getBoundingClientRect().top-body.getBoundingClientRect().top-q('.terra-head').offsetHeight-10
  }
  function closePit(){
    if(!claymode)return
    ModelRoom.release()
    host.replaceChildren()
    pitLive.hidden=true
    claymode=null
    ;[...pitButtons,...figures].forEach(b=>b.setAttribute('aria-pressed',false))
  }
  function openClay(pits,i,scroll=true){
    const rows=pits?pitRows:figureRows,group=pits?pitButtons:figures
    if(claymode!==group){
      closePit()
      claymode=group
      q(pits?'.clay-pits':'.terra-lineup').after(pitLive)
      pitLive.hidden=false
      q('[data-close-pit]').hidden=!pits
      ModelRoom.mount(host,rows,rows[i][0])
      const select=host.querySelector('select'),stage=q('#pit-mesh .mesh-stage')
      host.querySelector('.mesh-help').textContent='拖动旋转 · 滚轮或双指缩放 · 右键拖动或双指平移'
      if(!pits){
        stage.insertAdjacentHTML('beforeend','<div class="clay-compare" role="group" aria-label="选择复原状态"><button data-reveal="0">复原前</button><button data-reveal="1">复原后</button></div>')
        const toggles=qa('[data-reveal]')
        function swap(){
          toggles.forEach((b,n)=>b.setAttribute('aria-pressed',n===Number(restored)))
          const el=stage.querySelector('model-viewer')
          if(el)el.variantName=restored?'复原后':'复原前'
        }
        toggles.forEach((b,n)=>b.onclick=()=>{restored=!!n;swap()})
        stage.addEventListener('meshready',swap)
        select.addEventListener('change',swap)
        swap()
      }
      function sync(){
        group.forEach((b,j)=>b.setAttribute('aria-pressed',j===select.selectedIndex))
        if(!pits)claycurrent=select.selectedIndex
      }
      select.addEventListener('change',sync);sync()
    }else if(host.querySelector('select').selectedIndex!==i){
      const select=host.querySelector('select')
      select.selectedIndex=i;select.dispatchEvent(new Event('change'))
    }
    if(scroll)showAt(pits?pitLive:q('.terra-lineup'))
  }
  figures.forEach((b,i)=>b.onclick=()=>openClay(false,i))
  pitButtons.forEach((b,i)=>b.onclick=()=>openClay(true,i))
  q('[data-shelf=pits]').onclick=()=>showAt(q('#pit-head'))
  q('[data-close-pit]').onclick=q('[data-shelf=top]').onclick=()=>{openClay(false,claycurrent,false);body.scrollTop=0}

  function switchTab(i,focus=false) {
    for (const [k,b] of buttons.entries()) {
      b.setAttribute('aria-selected',String(i===k));
      b.tabIndex=i===k?0:-1;
      q('#'+b.getAttribute('aria-controls')).hidden=i!==k;
    }
    if(i!==3)player.pause();else prepareFilm(player,'terracotta');if(i!==2)closePit();else openClay(false,claycurrent,false);
    if(i===1&&!shown)drawGallery();
    body.scrollTop=0;
    if(focus)buttons[i].focus({preventScroll:true});
  }
  body.terraCleanup=()=>{closePit();
    player.pause();

    body.terraCleanup=null;
  };
  buttons.forEach((b,i)=>{
    b.onclick=()=>switchTab(i);
    b.onkeydown=e=>{
      const index=({ArrowRight:(i+1)%buttons.length,ArrowLeft:(i+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1})[e.key];
      if(typeof index!=='number')return;
      e.preventDefault();
      switchTab(index,true);
    };
  });
  qa('[data-terra-go]').forEach(b=>b.onclick=()=>switchTab(+b.dataset.terraGo,true));
  const modelButtons=qa('[data-terra-model]'), all=q('[data-terra-all]');
  function updateAll() {
    all.firstChild.textContent=modelButtons.every(b=>b.getAttribute('aria-pressed')==='true')?'全部还原 ':'全部复色 ';
  }
  modelButtons.forEach(b=>b.onclick=()=>{
    b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
    updateAll();
  });
  all.onclick=()=>{
    const next=modelButtons.some(b=>b.getAttribute('aria-pressed')==='false');
    modelButtons.forEach(b=>b.setAttribute('aria-pressed',String(next)));
    updateAll();
  };
  function drawGallery() {
    shown=true;
    const [label,title,description,range]=sets[collection], items=range.filter(item=>item[mode]!=null);
    qa('.terra-categories button').forEach((b,i)=>b.setAttribute('aria-pressed',String(collection===i)));
    qa('.terra-modes button').forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
    q('.terra-catalog h4').textContent=title;
    q('.terra-catalog p').textContent=description;
    const gallery=q('.terra-gallery');
    gallery.style.setProperty('--count',items.length);
    gallery.innerHTML=items.map(item=>`<button type="button" aria-label="放大查看${item[2]}${mode?'线框稿':'视觉稿'}"><img src="${dir}ui/${item[mode]}.png" decoding="async" alt="韩文版${item[2]}"><span>${item[2]}</span></button>`).join('');
    gallery.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>openImgLightbox(b.querySelector('img').src,`${label} · ${items[i][2]} · ${mode?'线框稿':'视觉稿'}`));
  }
  qa('.terra-categories button').forEach((b,i)=>b.onclick=()=>{collection=i;drawGallery()});
  qa('.terra-modes button').forEach((b,i)=>b.onclick=()=>{mode=i;drawGallery()});
}


function renderJian(body){
 const parts=['作品介绍','空间设计','交互流程','技术与设备','视频放映']
 const journey=[
 ["辨认方向","雾里传来的风声","刚进入大厅时，只听得见风。最初约七秒，浓雾遮住了空间的边界。接下来的七秒里，五扇门从左到右依次浮现。我想给观众一点时间，让他们在迈出第一步之前，先转头看看自己身处何处。","lobby"],
 ["靠近","循声走向一扇门","左右手交替摆动，身体便朝视线所指的方向前进。用摇杆转身。越靠近门，轮廓越亮，脚下的雾也随之流动。风声渐强，走到近处，便能听见门内的声音。","entrance"],
 ["穿行","跨过门框","在门前停留，可以仔细看围绕门框的物件。跨过门槛，门框随即散成粒子，雾气在约 3.25 秒内遮住视野。雾散时，房间里的声音逐渐清晰，观众可以继续走动。","revision/cross.png"],
 ["触碰","用手拨开粒子","按住握把键，挥动手柄。系统实时读取手的位置和运动方向，手边的粒子向两侧弯曲，让出一条路。手移开后，发光的轨迹还会停留约 1.75 秒。","flow"],
 ["辨认","握住眼前的房间","持续按住任一侧握把键约 3.2 秒，漂浮的点逐渐归位，桌面与墙面的纹理随之显现，声音也变得清亮。松开手，表面在约 3.8 秒内重新散去，声音再次变得遥远。","return"],
 ["返回","从原来的门离开","入口也是出口。从房间内穿过那扇门，粒子重新聚成门框，室内的声音渐渐消失。回到大厅时，你站在刚才选中的门外，眼前仍是雾中那一排熟悉的光。","doorway"]
 ]
 body.innerHTML=`<article class="jian">
 <div class="jbar"><h2 id="jian-title" tabindex="-1">间 <small>虚拟现实　/　2026</small></h2>
 <nav role="tablist" aria-label="间">${parts.map((n,i)=>`<button role="tab" id="jt${i}" aria-controls="jp${i}" aria-selected="${!i}" tabindex="${i?-1:0}">${n}</button>`).join('')}</nav></div>
 <div id="jp0" role="tabpanel" aria-labelledby="jt0">
 <header class="jian-lead"><img src="jian/lobby.jpg" alt="雾中呈半圆排列的五扇粒子门"><div>
 <span class="jian-mini">An interactive VR work by Wang Peiyan</span>
 <div class="place">The Memory<br><i>of Place</i></div><p>How many times do you have to visit a place before it feels like home?</p>
 <nav><button data-to="1">Explore the rooms　<x-ne aria-hidden="true">↗︎</x-ne></button><button data-to="4">Watch the film　▶</button></nav></div></header>
 <section class="jian-intro"><div><span class="jian-mini">创作手记</span><h3>一次次回到原处，<br>慢慢认识一座城</h3></div>
 <div><p>刚到韩国读书时，我常去的地方只有几处。家里的书桌、网吧的座位、学校附近的餐馆，渐渐连成了我熟悉这座城市的路线。后来，只要想起两把椅子之间的距离，就能回忆起在那里度过的一整个下午。</p>
 <p>我把其中两个反复造访的空间扫描下来，放进《间》。起初，家具只剩模糊的轮廓。伸出手，点云跟着手势移动。握住手柄，桌面的纹理和墙上的画慢慢回来。手一松开，细节又散去了。</p><p>我想让观众用身体感受回忆需要付出的力气。握得越久，眼前这个地方就越完整。</p></div></section></div>
 <div id="jp1" role="tabpanel" aria-labelledby="jt1" hidden>
 <section id="jian-places"><span class="jian-mini">大厅布局</span><h3>五扇门，两个房间</h3>
 <p>五扇门沿半径约 4.4 米的半圆排开，朝向站在中央的观众。最左边通往家里的书房，最右边通往网吧。中间三扇门只留下微弱的轮廓，为日后加入的场所保留位置。</p>
 <nav class="jian-rooms"><button data-room="0">家中书房</button><button data-room="1">网吧</button></nav>
 <div class="jian-room"><div><div class="jian-compare"><img alt=""><img alt=""><span aria-hidden="true">‹　›</span><input type="range" min="0" max="100" value="48" aria-label="拖动比较点云与实景扫描"></div>
 <div class="jian-key"><span>点云</span><span>拖动对比</span><span>实景纹理</span></div></div>
 <div><div class="jian-scenes"><img alt=""><img alt=""></div><p aria-live="polite"></p></div></div></section>
 <section class="jpair"><div><span class="jian-mini">尺度与识别</span><h3>门框上的线索</h3><p>门内留出约 0.8 米宽、2 米高的通道。我把熟悉的物件放在门框四周。还没跨过门槛，观众就可以从它们的大小和摆放位置猜出门后的场所。</p></div><img loading="lazy" src="jian/lobby.jpg" alt="两侧门框发亮，中间三扇门隐在雾中"></section></div>
 <div id="jp2" role="tabpanel" aria-labelledby="jt2" hidden>
 ${journey.map(([tag,title,p,im],i)=>`<section class="jpair"><div><span class="jian-mini">0${i+1}　 /　 ${tag}</span><h3>${title}</h3><p>${p}</p></div><img loading="lazy" src="${im.endsWith('png')?im:'jian/'+im+'.jpg'}" alt="${tag}"></section>`).join('')}</div>
 <div id="jp3" role="tabpanel" aria-labelledby="jt3" hidden>
 <section class="jpair"><div><span class="jian-mini">硬件设备　 /　 头部追踪</span><h3>Meta Quest 3</h3><p>头显持续追踪头部朝向。环顾大厅，找到两扇发亮的门。开始摆臂后，视线朝向决定前进的方向。</p><p><b>电脑端 → Quest Link → 头显</b><br>电脑运行 Unity 原型，通过 Quest Link 将渲染画面传至头显，同时把头部和手柄的追踪数据传回场景。</p></div>
 <figure class="jkit"><img loading="lazy" src="revision/quest.png" alt="Meta Quest 3 头显"><img loading="lazy" src="revision/touch.png" alt="双手柄 Touch Plus"></figure></section>
 <section class="jpair"><div><span class="jian-mini">交互输入　 /　 触觉反馈</span><h3>双手柄 Touch Plus</h3><p>交替摆臂向前移动，用摇杆控制转向。进入房间后，按下哪一侧的握把键，那只手就会感到短暂振动。挥动手柄可以扰动点云，保持握持则让场景逐渐复原。</p><p>振动只在按下时出现一次，提示接触已经发生。随后，观众通过画面和环境声的变化判断房间恢复了多少。</p></div><img loading="lazy" src="jian/wake.jpg" alt="手柄划过点云留下的轨迹"></section>
 <section class="jpair"><div><span class="jian-mini">空间扫描　 /　 实时渲染</span><h3>从实景扫描到点云</h3><p>带纹理的网格和点云使用同一套空间坐标。纹理渐渐显现时，家具仍停在原处。观众先从空间的比例辨认房间，再从墙上的痕迹确认自己的记忆。</p><p>目前的原型已连通大厅、书房与网吧。下一轮头显测试将关注行走时的舒适度、听见声音提示的距离，以及粒子聚合时的画面流畅度。</p></div><img loading="lazy" src="jian/study.jpg" alt="书房的空间扫描"></section></div>
 <div id="jp4" role="tabpanel" aria-labelledby="jt4" hidden><section id="jian-film">
        <span class="jian-mini">完整演示　 /　 01:24</span><h3>间</h3>
        <video src="jian/JIAN.mp4" controls playsinline preload="none" poster="jian/lobby.jpg" aria-label="间 · 虚拟现实原型完整演示"></video>
        <nav aria-label="跳转到影片章节" class="jian-chapters">
          <button data-time="0"><i>00:00</i>大厅</button><button data-time="19"><i>00:19</i>书房</button>
          <button data-time="38"><i>00:38</i>粒子消散</button><button data-time="49"><i>00:49</i>网吧</button>
          <button data-time="76"><i>01:16</i>返回大厅</button>
        </nav>
      </section>
      </div>
 </article>`
 const root=body.querySelector('.jian'),film=root.querySelector('video'),tabs=[...root.querySelectorAll('[role=tab]')]
 function visit(i){
  tabs.forEach((b,n)=>{b.tabIndex=i===n?0:-1;b.setAttribute('aria-selected',i===n);root.querySelector('#jp'+n).hidden=i!==n})
  if(i!==4)film.pause();else prepareFilm(film,'jian')
  body.scrollTop=0;tabs[i].focus({preventScroll:true})
 }
 tabs.forEach((b,i)=>{b.onclick=()=>visit(i);b.onkeydown=e=>{let k={ArrowRight:(i+1)%5,ArrowLeft:(i+4)%5,Home:0,End:4}[e.key];if(k!=null){e.preventDefault();visit(k)}}})
 root.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>visit(+b.dataset.to))
 const chapters=root.querySelectorAll('[data-time]')
  chapters.forEach(button=>button.onclick=()=>{
    film.currentTime=+button.dataset.time
    film.play().catch(()=>{})
  })
  film.ontimeupdate=()=>chapters.forEach((b,i)=>b.setAttribute('aria-current',film.currentTime>=+b.dataset.time&&(!chapters[i+1]||film.currentTime<+chapters[i+1].dataset.time)))
  const compare=root.querySelector('.jian-compare'),slider=compare.querySelector('input'),images=root.querySelectorAll('.jian-room img'),buttons=root.querySelectorAll('[data-room]')
  slider.oninput=()=>compare.style.setProperty('--cut',slider.value+'%')
  function selectRoom(i){
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
    const files=i?['b-room','b-dust','entrance','cafe']:['a-room','a-dust','doorway','study']
    images.forEach((img,k)=>{
      img.src='jian/'+files[k]+'.jpg'
      img.alt=buttons[i].textContent+' · '+['实景纹理','点云','粒子门','空间扫描'][k]
    })
    root.querySelector('.jian-room p').textContent=i
      ?'显示器、键盘和椅背勾勒出入口的形状。走进网吧，两排座位一直延伸到过道尽头的拐角。即使纹理还没有出现，走道的宽窄也足以让我认出这里。'
      :'书、桌子和矮柜围出回家的入口。最先浮现的是桌沿和衣柜的轮廓。直到墙上那幅画重新显现，我才确信自己回到了熟悉的房间。'
    slider.value=i?46:26;slider.oninput()
  }
  buttons.forEach((b,i)=>b.onclick=()=>selectRoom(i))
  selectRoom(0)
}



function renderHuashang(body) {
  const names=['作品介绍','影像构成','分镜设计','制作过程','纹样与服饰','视频放映'];
  const chapters=[
    [0,'片头','opening','墨色中，四道人影围着片名逐渐成形。字幕点出五个时代，随后让位给衣袖的动作。'],
    [12.5,'商周','ritual','人物在正面展开双臂。宽袖抬起，衣缘的光点连成一道弧线，礼服的分量第一次显现。'],
    [18.8,'汉','han','身体开始转动，长袖和飘带晚一步才跟上。袖尖留下的红色弧线，引着视线横向移动。'],
    [26.2,'唐','turn','披帛划过齐胸的裙腰。蓝绿逐渐过渡到紫金，旋转时散开的光点把舞者的动作延长到画面边缘。'],
    [43,'宋','fan','镜头靠近团扇。先看扇面上的花枝，再看衣领和系带，随后转入深色圆领袍。'],
    [54,'明','fish','凤冠、霞帔与飞鱼服依次出现。金线跟着布面起伏，最后落到握住刀柄的手上。'],
    [68.6,'片尾','sword','衣纹淡出，片名再度出现。']
  ];
  const looks=[
    ['ritual','商周','贵族礼服','沿着肩线看两边袖口。手臂抬高以后，素色衣料从腕部垂下，勾出宽大的轮廓。',16],
    ['sleeve','汉','礼服与长袖','转身时，红色长带掠过深色衣身。手已经停下，袖口的点光还在沿原来的方向流动。',24],
    ['tang','唐','齐胸襦裙','裙腰提到胸前，长裙向下垂落。轻薄的蓝色披帛在身体两侧飘起，衬出裙身的纵向线条。',32],
    ['silk','宋','褙子与团扇','团扇移开，浅色衣襟露出来。一道细红系带，让原本很接近的几层白色有了区分。',46],
    ['robe','宋','圆领袍与幞头','蓝袍上的暗纹藏在褶皱里。双手相合时，袖口的光点慢慢收拢，隐约能看出布面上重复的花纹。',51],
    ['crown','明','凤冠霞帔','从蓝色冠饰往下看，两道霞帔垂在红衣上。光点沿金色的装饰聚集，绣线亮了起来。',56],
    ['fish','明','飞鱼服','镜头贴近胸前的飞鱼纹。金线绕过红色衣褶，细小的颗粒随布料明暗一同起伏。',64]
  ];
  const boards=['云纹初现','云气下沉','光点落下','舞者显影','宽袖展开','轮廓离散','粒子回旋','衣摆聚拢','长袖向右','新装成形','身形渐隐','横向扩散','层衣重构','飘带出画','回身收袖','云纹回旋','光点上升','人形再现','衣缘消散','归于黑场'];
  const motifs=[['13-X6.png','山海环纹'],['13-X8.png','对称花叶纹'],['13-X9.png','如意云纹'],['14-X6.png','褐地回纹'],['14-X8.png','玄地菱格纹'],['14-X9.png','绿地团花纹'],['14-X10.png','米地小花纹'],['14-X11.jpg','朱地金云纹']];
  const two=n=>String(n).padStart(2,'0');
  const stamp=t=>two(Math.floor(t/60))+':'+two(Math.floor(t%60));
  const still=name=>'huashang/'+name+(name.includes('.')?'':'.webp');
  const picture=(name,title)=>`<button class="hs-picture" type="button" data-zoom aria-label="放大查看${title}"><img loading="lazy" decoding="async" src="${still(name)}" alt="${title}"></button>`;
  const jump=(t,label)=>`<button class="hs-jump" type="button" data-time="${t}"><i aria-hidden="true"></i>${label}</button>`;
  const heading=(index,title,copy)=>`<header class="hs-heading"><small>${two(index+1)}　/　${names[index]}</small><h3>${title}</h3><p>${copy}</p></header>`;
  const process=[
    ['16-X6.png','生成服饰人物','从五个时期的服饰中选取轮廓鲜明的造型，用生成式图像探索袖宽、裙腰和配色。把人物原图和粒子预览并排看，检查衣服散成光点后还能认出哪些特征。','前期试验 · 人物与点云对照'],
    ['han','让衣袖跟着人动','将选出的静帧生成动态影像。抬手时看袖口，转身时看飘带，动作能不能成立，往往取决于布料比手臂稍晚落下的那一刻。','动态素材 · 汉代长袖'],
    ['16-X8.png','用粒子重建轮廓','在 TouchDesigner 中以人物视频为输入，用实例化的粒子重建衣服的颜色和形状。先让光点贴合身形，再沿动作散开，等下一身衣装出现时重新聚拢。','工作界面 · 舞蹈输入与粒子输出'],
    ['stole','剪辑与输出','前半段用连续的全身动作连接朝代。唐代舞袖退去后，插入一段短字幕，把观看距离从全身拉到领口、扇面和刺绣。成片采用横幅，让袖缘的轨迹有空间完整展开。','成片局部 · 明代衣饰']
  ];
  const panels=[
    `<header class="hs-hero">
      <img src="huashang/fan.webp" alt="宋代女子举起团扇，扇面花枝化为点光" fetchpriority="high">
      <div><small>数字影像　 /　2026</small><h2 id="hs-title" tabindex="-1">华裳</h2><div class="hs-roman" lang="en">Huashang</div>
      ${jump(0,'播放全片　01:13')}</div>
    </header>
    <div class="hs-wrap">
      <div class="hs-intro"><div><small>01　/　项目概述</small><h3>一抬袖，<br>衣裳有了动势。</h3></div>
        <div><p>《华裳》沿着商周、汉、唐、宋、明五个时期，追随一件衣服在动作中改变的形状。宽袖向两侧展开，披帛绕过肩头，最后，镜头停在飞鱼服的一缕金线上。</p>
        <p>我们把生成影像中的人物化作许多细小的光点。舞者转身时，上一件衣服的轮廓还留在空中，下一件已经开始成形。</p></div>
      </div>
      <div class="hs-duo"><div><h4>创作背景</h4><p>在手机上翻看服饰图录，很容易记住一件衣服的颜色，却很难想象穿着它转身时，袖子会走出多大的弧线。我们把这个问题交给舞者，用短片记录衣料离开身体、又落回身侧的过程。</p></div>
      <div><h4>创作目的</h4><p>我们希望观众先从动作里看出服饰的差别。商周礼服看袖幅，唐代襦裙看腰线，宋明服饰则把目光带到扇面与绣纹。年代和服饰名称只在画面边缘作提示。</p></div></div>
      <dl class="hs-spec"><div><dt>创作团队</dt><dd>王沛岩（왕배안）、만자건、소창、유희요</dd></div><div><dt>制作方式</dt><dd>AIGC · TouchDesigner · 影像剪辑</dd></div><div><dt>成片规格</dt><dd>1920 × 1080　/　30 帧每秒　/　73 秒</dd></div></dl>
    </div>`,
    `<div class="hs-wrap">${heading(1,'从衣袖的弧线，到一根绣线','片头交代五个时期。商周至唐用全身动作呈现衣服的形制，宋、明两段转向近景。选择时间点，可以直接观看对应片段。')}
      <div class="hs-timeline">${chapters.slice(1,6).map(([t,era,frame,copy],i)=>`<div>${picture(frame,era+' · 成片画面')}<div><small>${stamp(t)}　—　${stamp(chapters[i+2][0])}</small><h3>${era}</h3><p>${copy}</p>${jump(t,'观看这一段')}</div></div>`).join('')}</div>
      <div class="hs-note"><h4>声音构想</h4><p>声音方案从低频长音和细碎的颗粒声开始，汉、唐两段逐步加强节奏。到了宋代，古琴、水滴和风铃给团扇的特写留出空隙。结尾让节拍渐弱，想象衣纹散尽后，空气里还留着一阵微响。</p></div>
    </div>`,
    `<div class="hs-wrap">${heading(2,'二十格里的聚与散','前期分镜沿一位舞者的动作展开。最初为 30 至 45 秒的竖屏短片构思，成片扩展为 73 秒横屏，保留了粒子聚散的节奏，也给扇面和刺绣多留了几个近景。')}
      ${[[0,4,'从云纹到人形'],[4,8,'展开与回旋'],[8,12,'长袖带出下一身衣裳'],[12,16,'衣带化作云纹'],[16,20,'从光点回到黑场']].map(([a,b,label])=>`<section class="hs-draw"><h4><small>${two(a+1)} — ${two(b)}</small>${label}</h4><div class="hs-boards">${boards.slice(a,b).map((v,k)=>`<figure>${picture('board-'+two(a+k+1)+'.jpg','分镜 '+two(a+k+1)+' · '+v)}<figcaption>${v}</figcaption></figure>`).join('')}</div></section>`).join('')}
    </div>`,
    `<div class="hs-wrap">${heading(3,'一帧衣裳如何变成点云','从服饰原图到动态素材，每一轮试验都回到同一个问题。光点散到什么程度，还能看清舞者穿的衣服？')}
      <div class="hs-timeline hs-process">${process.map(([img,name,copy,caption],i)=>`<div><figure>${picture(img,caption)}<figcaption>${caption}</figcaption></figure><div><small>步骤　${two(i+1)}</small><h3>${name}</h3><p>${copy}</p></div></div>`).join('')}</div>
    </div>`,
    `<div class="hs-wrap">${heading(4,'五个时期，七组衣装','选择服饰查看成片细节，点击画面可放大。')}
      <div class="hs-buttons" role="group" aria-label="选择服饰">${looks.map(([,era,title],i)=>`<button type="button" data-look="${i}">${era} · ${title}</button>`).join('')}</div>
      <div class="hs-look" aria-live="polite"></div>
      <div class="hs-note"><h4>纹样习作</h4><p>前期以生成图像试验两种构图。山海、花叶和祥云各自围成完整的图形，回纹、菱格和团花则反复铺开。这里展示的是设计参考，成片中的纹样可以在上方服饰特写里细看。</p></div>
      ${[motifs.slice(0,3),motifs.slice(3)].map((group,i)=>`<div class="hs-motifs ${i?'hs-textiles':''}">${group.map(([img,title])=>`<figure>${picture(img,title)}<figcaption>${title}</figcaption></figure>`).join('')}</div>`).join('')}
    </div>`,
    `<div class="hs-cinema"><video aria-label="华裳全片" src="huashang/huashang.mp4" controls playsinline preload="none" poster="huashang/opening.webp"></video>
      <div class="hs-meta"><h3>华裳</h3><div role="group" aria-label="播放清晰度"><button type="button" data-res="hd">1080p 高清</button><button type="button" data-res="light">480p 流畅</button></div></div>
      <div class="hs-buttons" role="group" aria-label="选择放映章节">${chapters.map(([t,label])=>`<button type="button" data-time="${t}">${label}　${stamp(t)}</button>`).join('')}</div>
    </div>`
  ];
  body.innerHTML=`<article class="hs">
    <style>#work-modal.huashang-open #work-modal-body{padding:0;background:#0d0b0a!important}
#work-modal.huashang-open #work-modal-accent{background:#ddbd8a!important}
.hs{--gold:#e3bd86;--line:1px solid #ecd9bd38;--pad:clamp(22px,6vw,106px);--space:clamp(36px,5vw,88px);font:400 16px/1.6 system-ui,sans-serif;color:#f5eddf;max-width:1680px;margin:auto}
.hs [hidden]{display:none!important}
.hs button{color:inherit;cursor:pointer;font:inherit;background:none}
.hs button:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}
.hs .hs-tabs{position:sticky;top:0;display:flex;overflow:auto;gap:clamp(20px,2.9vw,52px);white-space:nowrap;z-index:4;padding:0 var(--pad);background:#100e0df7;border-bottom:var(--line);scrollbar-width:none}
.hs-tabs::-webkit-scrollbar,.hs-buttons::-webkit-scrollbar{display:none}
.hs-tabs [role=tab]{flex-shrink:0;font-size:clamp(14px,1.12vw,18px);padding:17px 0;color:#c9bfb4;border-bottom:2px solid transparent}
.hs-tabs [aria-selected=true],.hs-tabs button:hover{color:var(--gold);border-color:currentColor}
.hs small,.hs dt,.hs figcaption,.hs-meta span{display:block;font:400 clamp(12px,.94vw,16px)/1.6 system-ui,sans-serif;letter-spacing:.1em;color:var(--gold);font-variant-numeric:tabular-nums}
.hs figcaption{color:#c3b6a4;margin-top:12px;letter-spacing:.035em}
#work-modal.huashang-open #work-modal-body .hs p{font:400 clamp(15px,1.13vw,19px)/1.96 system-ui,sans-serif;letter-spacing:.02em;color:#d4cabe;max-width:45em;text-wrap:pretty}
.hs p+p{margin-top:1em}
#work-modal.huashang-open #work-modal-body .hs h3{font:500 clamp(28px,3.05vw,57px)/1.4 var(--song);letter-spacing:.01em;margin:14px 0 18px;color:#f7ecda}
.hs h4{font:500 clamp(21px,1.8vw,34px)/1.4 var(--song);margin-bottom:16px;color:#fae6c6}
.hs .hs-wrap{padding:var(--space) var(--pad) calc(var(--space) * 1.4)}
.hs .hs-hero{display:flex;position:relative;background:black;isolation:isolate;min-height:clamp(390px,38vw,670px);align-items:center;overflow:hidden;padding:var(--space) 9%}
.hs-hero img,.hs-hero:after{position:absolute;inset:0;margin:auto 0 auto auto;width:76%;height:100%;object-fit:cover;z-index:-2}
.hs-hero:after{content:"";width:100%;z-index:-1;background:linear-gradient(90deg,#000 0%,#000 35%,transparent 61%),linear-gradient(0deg,#000 1%,transparent 23%)}
#work-modal.huashang-open #work-modal-body .hs #hs-title{font:400 clamp(78px,9vw,156px)/1.2 var(--song);letter-spacing:.1em;margin:20px 0 2px -.04em;outline:0;color:#f9e2bb}
.hs .hs-roman{font:italic 400 clamp(32px,3.85vw,72px)/1 'Times New Roman',serif;letter-spacing:-.04em;color:#f9e2bb}
.hs .hs-jump{display:inline-flex;align-items:center;gap:12px;color:var(--gold);padding:10px 0;margin-top:20px;font-size:14px;letter-spacing:.05em;border-bottom:1px solid #e3bd8677;transition:color .25s}
.hs-jump i{display:inline-block;border-left:9px solid currentColor;border-top:6px solid transparent;border-bottom:6px solid transparent}
.hs .hs-jump:hover{color:white}
.hs-hero .hs-jump{margin-top:clamp(22px,3vw,62px)}
.hs-intro,.hs-duo,.hs-spec,.hs-note,.hs-look,.hs-timeline>div{display:grid;gap:clamp(20px,5vw,92px);grid-template-columns:.86fr 1.14fr}
.hs-intro,.hs-duo,.hs-heading,.hs-note{padding-bottom:var(--space)}
.hs-duo,.hs-spec,.hs-note,.hs-timeline>div,.hs-draw{padding-top:calc(var(--space)*.78);border-top:var(--line)}
.hs-spec{grid-template-columns:1.3fr 1fr 1fr;gap:2em;font-size:clamp(14px,1.08vw,18px)}
.hs dt{margin-bottom:.7em}
.hs .hs-picture{background:#000;display:block;width:100%;overflow:hidden;cursor:zoom-in}
.hs-picture img{width:100%;display:block;height:auto;aspect-ratio:16/9;object-fit:contain;transition:transform .6s}
@media(hover:hover){.hs-picture:hover img{transform:scale(1.025)}}
.hs-look,.hs-timeline>div{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;padding-bottom:calc(var(--space)*.78)}
.hs-timeline>div:nth-child(even){grid-template-columns:1fr 1.5fr}
.hs-timeline>div:nth-child(even)>:first-child{order:1}
.hs-process img{aspect-ratio:auto}
.hs-boards,.hs-motifs{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,1.6vw,24px)}
.hs-draw{margin-bottom:calc(var(--space)*.78)}
.hs-draw small{display:inline-block;margin-right:1.6em;vertical-align:middle}
.hs-boards img{aspect-ratio:1.57;filter:brightness(1.5)}
.hs .hs-buttons{display:flex;flex-wrap:wrap;gap:9px;margin:0 0 30px}
.hs-buttons button{white-space:nowrap;color:#c7beb2;padding:9px 14px;font-size:14px;border-radius:999px;border:var(--line);transition:background .18s,color .18s}
.hs-buttons button:hover{border-color:var(--gold);color:var(--gold)}
.hs-buttons button:is([aria-pressed=true],[aria-current=true]){background:#e3c79c;color:#1a1009}
.hs-motifs{grid-template-columns:repeat(3,1fr);margin-bottom:32px}
.hs-motifs img{aspect-ratio:1.5}
.hs-textiles{grid-template-columns:repeat(5,1fr)}
.hs-textiles img{object-fit:cover;aspect-ratio:1.46}
.hs-cinema{padding:clamp(16px,3vw,48px) var(--pad);max-width:1400px;margin:auto}
.hs .hs-cinema video{display:block;background:#000;width:100%;height:auto;aspect-ratio:16/9;max-height:calc(100svh - 325px);min-height:180px;object-fit:contain}
.hs-meta{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
@media(max-width:760px){
.hs-tabs [role=tab]{padding:14px 0}
.hs .hs-hero{align-items:flex-end;min-height:clamp(416px,111vw,540px);padding:32px var(--pad)}
.hs-hero img{inset:0 auto auto 0;width:135%;left:-9%;height:76%;max-width:none;object-position:52% 50%}
.hs-hero:after{background:linear-gradient(0deg,#000 26%,transparent 67%),radial-gradient(ellipse 43% 40% at top left,#000 0%,#000 49%,transparent 90%),linear-gradient(90deg,#000 0%,transparent 42%)}
#work-modal.huashang-open #work-modal-body .hs #hs-title{font-size:64px;margin:10px 0 5px}
.hs-hero .hs-jump{margin-top:15px}
.hs .hs-intro,.hs .hs-duo,.hs .hs-spec,.hs .hs-note,.hs .hs-look,.hs .hs-timeline>div{grid-template-columns:1fr}
.hs .hs-timeline>div:nth-child(even)>:first-child{order:0}
#work-modal.huashang-open #work-modal-body .hs h3{margin:9px 0 14px}

.hs-boards,.hs-textiles{grid-template-columns:1fr 1fr}
.hs .hs-motifs:not(.hs-textiles){grid-template-columns:1fr}
.hs .hs-motifs:not(.hs-textiles) img{max-height:220px}
.hs-draw h4{font-size:18px}
.hs .hs-buttons{gap:7px;margin-bottom:24px}
.hs-buttons button{font-size:13px;padding:8px 11px}
.hs-cinema{padding:20px 0}
.hs-cinema .hs-meta,.hs-cinema .hs-buttons{margin-inline:var(--pad)}
.hs .hs-cinema video{max-height:55svh}
}
@media(prefers-reduced-motion:reduce){.hs-picture img{transition:none}}
.hs-meta button{color:#c9bfb4;white-space:nowrap;font-size:clamp(12px,1.2vw,16px);padding:10px 7px;border-bottom:1px solid transparent}
.hs-meta button[aria-pressed=true]{color:var(--gold);border-color:currentColor}
@media(max-width:580px){
.hs .hs-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding-inline:12px;gap:0 10px}
.hs-tabs [role=tab]{padding:10px 0;font-size:13px}
.hs .hs-hero{min-height:clamp(390px,108vw,500px)}
.hs-meta h3{white-space:nowrap}
}

</style>
    <div role="tablist" aria-label="华裳作品详情" class="hs-tabs">${names.map((n,i)=>`<button role="tab" type="button" id="hs-tab-${i}" aria-controls="hs-panel-${i}">${n}</button>`).join('')}</div>
    ${panels.map((_,i)=>`<section id="hs-panel-${i}" role="tabpanel" aria-labelledby="hs-tab-${i}" hidden></section>`).join('')}
  </article>`;
  const root=body.querySelector('.hs'), tabs=[...root.querySelectorAll('[role=tab]')], pages=[...root.querySelectorAll('[role=tabpanel]')];
  let film;
  function showLook(i){
    const [name,era,title,copy,t]=looks[i];
    root.querySelectorAll('[data-look]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.look)===i));
    root.querySelector('.hs-look').innerHTML=`${picture(name,era+' · '+title)}<div><small>${two(i+1)} / 07　　${era}</small><h3>${title}</h3><p>${copy}</p>${jump(t,stamp(t)+'　从这里播放')}</div>`;
  }
  function show(i,focus=false){
    if(i!==5&&film)film.pause();
    const page=pages[i],tab=tabs[i];
    tabs.forEach((b,k)=>{b.tabIndex=i===k?0:-1;b.setAttribute('aria-selected',i===k);pages[k].hidden=i!==k});
    if(!page.childElementCount){
      page.innerHTML=panels[i];
      if(i===4)showLook(0);
      if(i===5){
        film=page.querySelector('video');
        prepareFilm(film,'huashang');
        const jumps=[...page.querySelectorAll('[data-time]')];
        const update=()=>jumps.forEach((b,k)=>b.setAttribute('aria-current',film.currentTime>=chapters[k][0]&&(!chapters[k+1]||film.currentTime<chapters[k+1][0])?'true':'false'));
        film.addEventListener('timeupdate',update);update();
      }
    }
    if(focus)tab.focus({preventScroll:true});
    body.scrollTop=0;
    const strip=tab.parentElement;
    strip.scrollLeft=tab.offsetLeft+(tab.offsetWidth-strip.clientWidth)/2;
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>show(i);
    tab.onkeydown=e=>{
      const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if(next!==undefined){e.preventDefault();e.stopPropagation();show(next,true)}
    };
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-zoom')){const img=b.querySelector('img');openImgLightbox(img.src,img.alt)}
    if(b.hasAttribute('data-look'))showLook(Number(b.dataset.look));
    if(b.hasAttribute('data-time')){
      if(!pages[5].contains(b))show(5,true);
      film.currentTime=Number(b.dataset.time);
      film.play().catch(()=>{});
    }
  });
  show(0);
}

Object.assign(window,{renderImprint,renderThreshold,renderTerracotta,renderJian,renderHuashang});
})();
