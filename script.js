let store={
  whatsapp:'+33600000000',freeShipping:190,adminUser:'admin',adminPass:'admin123',
  mediaLibrary:[],
  collections:[
    {id:1,name:'Aphrodisiaques Femmes',sub:'10 produits',icon:'AF',color:'linear-gradient(160deg,#0a0a0f,#1a1a3e)',img:'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Notre collection phare dédiée au plaisir et à l\'épanouissement féminin. Chaque produit a été soigneusement sélectionné pour éveiller les sens, intensifier les sensations et nourrir l\'intimité avec des formules 100% naturelles.',
      benefits:['Formules naturelles testées dermatologiquement','Effets rapides et durables','Discrétion garantie à la livraison','Accompagnement personnalisé via WhatsApp']},
    {id:2,name:'Hygiène Féminine',sub:'8 produits',icon:'HF',color:'linear-gradient(160deg,#0a0a0f,#1a2d4e)',img:'https://images.pexels.com/photos/5240623/pexels-photo-5240623.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Parce que votre intimité mérite le meilleur, notre gamme d\'hygiène féminine réunit des soins doux, purifiants et naturels.',
      benefits:['pH équilibré et respectueux de la flore','Sans parabènes ni sulfates','Texture douce non irritante','Utilisable au quotidien']},
    {id:3,name:'Thés & Détox',sub:'6 produits',icon:'TD',color:'linear-gradient(160deg,#0a0a0f,#0f2a1a)',img:'https://images.pexels.com/photos/6962854/pexels-photo-6962854.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Réveillez votre vitalité de l\'intérieur grâce à nos thés et cures détox premium.',
      benefits:['Plantes africaines authentiques','Action drainante et minceur','Sans additif ni colorant','Cure de 14 à 28 jours recommandée']},
    {id:4,name:'Bonbons Excitants',sub:'5 produits',icon:'BE',color:'linear-gradient(160deg,#0a0a0f,#2d0a20)',img:'https://images.pexels.com/photos/1435296/pexels-photo-1435296.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Osez l\'audace avec nos bonbons excitants, la sensation qui fait parler toutes les femmes.',
      benefits:['Action visible en 15 à 30 minutes','Ingrédients naturels et comestibles','Sans effets secondaires','Goûts variés et délicieux']},
    {id:5,name:'Chaîne de Taille',sub:'Baya Collection',icon:'CZ',color:'linear-gradient(160deg,#0a0a0f,#2d2a0a)',img:'https://images.pexels.com/photos/3685523/pexels-photo-3685523.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'La Baya Collection revisite la tradition africaine de la chaîne de taille avec une élégance contemporaine.',
      benefits:['Fabriquée artisanalement','Matériaux hypoallergéniques','Taille ajustable','Symbolique culturelle africaine authentique']},
    {id:6,name:'Aphrodisiaques Hommes',sub:'8 produits',icon:'AH',color:'linear-gradient(160deg,#0a0a0f,#0a0a2d)',img:'https://images.pexels.com/photos/6724539/pexels-photo-6724539.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Une gamme pensée pour l\'homme qui souhaite retrouver confiance, endurance et intensité.',
      benefits:['Formules naturelles sans hormones','Booster d\'endurance et de vitalité','Résultats progressifs et durables','Discrétion absolue garantie']},
    {id:7,name:'Accessoires',sub:'7 produits',icon:'AC',color:'linear-gradient(160deg,#0a0a0f,#2d0a0a)',img:'https://images.pexels.com/photos/4041391/pexels-photo-4041391.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Des accessoires intimes de qualité pour enrichir votre vie amoureuse et votre bien-être personnel.',
      benefits:['Matériaux certifiés body-safe','Design discret et élégant','Facile d\'entretien','Livraison dans emballage neutre']},
    {id:8,name:'Nos Kits',sub:'Coffrets cadeaux',icon:'KT',color:'linear-gradient(160deg,#0a0a0f,#0a2d2a)',img:'https://images.pexels.com/photos/5874681/pexels-photo-5874681.jpeg?auto=compress&cs=tinysrgb&w=800',
      desc:'Offrez ou offrez-vous une expérience complète avec nos coffrets soigneusement composés.',
      benefits:['Sélection curatée par nos expertes','Packaging cadeau inclus','Économique par rapport à l\'achat séparé','Personnalisation possible sur demande']},
  ],
  products:[
    {id:1,name:'Bonbon Fontaine',cat:'Bonbons Excitants',price:10.90,desc:'Bonbon excitant effet mouillant naturel',fullDesc:'Le Bonbon Fontaine est le produit star de notre boutique. Composé d\'actifs naturels à base de plantes amazoniennes, il stimule la lubrification naturelle en moins de 20 minutes.',usage:'Consommer 20 à 30 minutes avant le rapport. Effets durables 2 à 4 heures.',icon:'',badge:'Bestseller',inStock:true,img:'https://images.pexels.com/photos/1435296/pexels-photo-1435296.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:2,name:'Miel Coller-Serrer',cat:'Aphrodisiaques Femmes',price:13.99,desc:'Miel aphrodisiaque resserrement intime',fullDesc:'Le Miel Coller-Serrer est une formule unique à base de miel naturel enrichi en plantes africaines purifiantes.',usage:'Appliquer une petite quantité en usage topique. Cure recommandée de 21 jours.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/4480158/pexels-photo-4480158.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:3,name:'Cristaux de Menthe',cat:'Aphrodisiaques Femmes',price:7.99,desc:'Effet fraîcheur et sensations intenses',fullDesc:'Les Cristaux de Menthe créent une sensation de fraîcheur intense et immédiate qui démultiplie la sensibilité.',usage:'Appliquer directement sur la zone souhaitée quelques minutes avant l\'acte.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/5275234/pexels-photo-5275234.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:4,name:'Mousse Intime',cat:'Hygiène Féminine',price:20.90,desc:'Mousse douce pour une hygiène intime parfaite',fullDesc:'Notre Mousse Intime est formulée avec des agents nettoyants d\'origine végétale qui respectent le pH naturel.',usage:'Utiliser quotidiennement lors de la toilette intime. Rincer soigneusement.',icon:'',badge:'Nouveau',inStock:true,img:'https://images.pexels.com/photos/5240623/pexels-photo-5240623.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:5,name:'SlimDétoxTea',cat:'Thés & Détox',price:35,desc:'Thé minceur et détox premium',fullDesc:'Le SlimDétoxTea est une infusion premium composée de 12 plantes soigneusement sélectionnées.',usage:'Infuser 1 sachet dans 250 ml d\'eau chaude. Boire 1 à 2 tasses par jour.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/6962854/pexels-photo-6962854.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:6,name:'CLIT PWR — Fraise',cat:'Aphrodisiaques Femmes',price:15.99,desc:'Baume clitoridien saveur fraise intense',fullDesc:'Le CLIT PWR Fraise est un baume de stimulation clitoridienne à base d\'extraits naturels de fraise.',usage:'Appliquer une petite quantité sur la zone clitoridienne. Effet perceptible en 5 à 10 minutes.',icon:'',badge:'Nouveau',inStock:true,img:'https://images.pexels.com/photos/1998630/pexels-photo-1998630.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:7,name:'CLIT PWR — Mojito',cat:'Aphrodisiaques Femmes',price:15.99,desc:'Baume clitoridien saveur mojito fraîcheur',fullDesc:'Version rafraîchissante du CLIT PWR, le Mojito combine la fraîcheur de la menthe et du citron vert.',usage:'Appliquer une noisette sur la zone clitoridienne. Ne pas utiliser sur peau lésée.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/4465969/pexels-photo-4465969.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:8,name:'Huile de Massage Rose',cat:'Accessoires',price:14.99,desc:'Huile de massage sensuelle pétales de rose',fullDesc:'Notre Huile de Massage Rose est une synergie raffinée d\'huile de jojoba, d\'argan et d\'extrait de pétales de rose.',usage:'Verser quelques gouttes dans les paumes, réchauffer et masser en mouvements circulaires.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/4041386/pexels-photo-4041386.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:9,name:'Vibromasseur Télécommandé',cat:'Accessoires',price:29,desc:'Vibromasseur discret télécommandé sans fil',fullDesc:'Ce vibromasseur télécommandé allie discrétion absolue et technologie de pointe.',usage:'Charger 2h avant la première utilisation. Nettoyer après chaque usage.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/8887193/pexels-photo-8887193.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:10,name:'Box Fiançailles',cat:'Nos Kits',price:148.96,desc:'Coffret cadeau complet romantique et sensuel',fullDesc:'La Box Fiançailles est notre coffret le plus complet. Elle réunit une sélection curatée de 6 produits complémentaires.',usage:'Chaque produit inclus dispose de sa propre notice d\'utilisation.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/5874681/pexels-photo-5874681.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:11,name:'Djeka',cat:'Aphrodisiaques Femmes',price:10,desc:'Plante africaine purifiante et tonifiante',fullDesc:'Le Djeka est une plante médicinale africaine utilisée depuis des siècles pour ses vertus purifiantes.',usage:'Préparer une décoction : 10 feuilles dans 1 litre d\'eau bouillante. Utiliser en bain de siège.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/5634206/pexels-photo-5634206.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:12,name:'Cure Buste Signature',cat:'Aphrodisiaques Femmes',price:41.99,desc:'Cure complète raffermissement et galbe buste',fullDesc:'La Cure Buste Signature est un programme complet de 4 semaines.',usage:'Appliquer le sérum matin et soir en massages circulaires ascendants.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/7038177/pexels-photo-7038177.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:13,name:'Détox Suprême',cat:'Thés & Détox',price:50,desc:'Kit détox complet ventre plat',fullDesc:'Le kit Détox Suprême est notre programme le plus intensif pour retrouver un ventre plat.',usage:'Boire le thé jour le matin à jeun et le thé nuit avant le coucher.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/11284797/pexels-photo-11284797.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:14,name:'Anneaux Vibrants Homme',cat:'Aphrodisiaques Hommes',price:10,desc:'Anneaux vibrants résistants pour prolonger le plaisir',fullDesc:'Notre set d\'anneaux vibrants pour homme est conçu pour prolonger le plaisir.',usage:'Choisir la taille adaptée. Nettoyer soigneusement après chaque utilisation.',icon:'',badge:'',inStock:true,img:'https://images.pexels.com/photos/6724539/pexels-photo-6724539.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {id:15,name:'Gamme Yoni',cat:'Hygiène Féminine',price:156.99,desc:'Collection complète soins féminins naturels',fullDesc:'La Gamme Yoni est notre collection la plus complète dédiée aux soins du féminin sacré.',usage:'Suivre le guide inclus pour une utilisation progressive et sécurisée.',icon:'',badge:'',inStock:false,img:'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600'},
  ],
  testimonials:[
    {id:1,name:'Sarah M.',text:'Des produits incroyables ! Le Bonbon Fontaine a tout changé pour moi. Je recommande vivement à toutes les femmes.',stars:5,date:'Février 2025',avatar:'S',captures:[]},
    {id:2,name:'Aminata K.',text:'Enfin des produits naturels qui fonctionnent vraiment. Le service via WhatsApp est super réactif et discret.',stars:5,date:'Janvier 2025',avatar:'A',captures:[]},
    {id:3,name:'Laure D.',text:'Le CLIT PWR Fraise est absolument divin. La qualité est au rendez-vous et la livraison ultra rapide !',stars:5,date:'Mars 2025',avatar:'L',captures:[]},
  ]
};

let cart=[],editingId=null,editingType=null,isAuthenticated=false;

function showView(id){
  if(id==='admin-dashboard'&&!isAuthenticated){showView('admin-login');return}
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id==='admin-dashboard'){
    setTimeout(()=>{renderDashboard();renderAdminProducts();renderAdminCollections();renderAdminTestimonials();renderMediaGallery();populateCategoryFilter();},50);
  }
  if(id==='admin-login'){
    document.getElementById('login-user').value='';
    document.getElementById('login-pass').value='';
    document.getElementById('login-error').style.display='none';
    const btn=document.getElementById('btn-login');
    btn.textContent='Se connecter';btn.style.background='';
  }
  window.scrollTo(0,0);
}

function toggleSidebarCollapse(){
  const sb=document.getElementById('admin-sidebar');
  sb.classList.toggle('collapsed');
  // Persist preference
  try{localStorage.setItem('sidebarCollapsed', sb.classList.contains('collapsed')?'1':'0');}catch(e){}
}
function restoreSidebarState(){
  try{
    const col=localStorage.getItem('sidebarCollapsed');
    if(col==='1')document.getElementById('admin-sidebar').classList.add('collapsed');
  }catch(e){}
}
function sidebarNav(el,sectionId){
  document.querySelectorAll('.sidebar-nav-item').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
  const sec=document.getElementById(sectionId);
  if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'});
  // Close sidebar on mobile
  if(window.innerWidth<=899)closeSidebar();
}
function toggleSidebar(){
  const sb=document.getElementById('admin-sidebar');
  const ov=document.getElementById('sidebar-overlay');
  const isOpen=sb.classList.contains('open');
  if(isOpen){closeSidebar();}else{sb.classList.add('open');ov.classList.add('open');document.body.style.overflow='hidden';}
}
function closeSidebar(){
  document.getElementById('admin-sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('open');
  document.body.style.overflow='';
}
function setNavActive(el){
  document.querySelectorAll('.sidebar-nav-item,.admin-nav-item').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
}

let pickerTarget=null,pickerSelectedId=null;

function handleFileSelect(e){processFiles(Array.from(e.target.files));e.target.value='';}
function handleDragOver(e){e.preventDefault();document.getElementById('upload-zone').classList.add('drag-over');}
function handleDragLeave(){document.getElementById('upload-zone').classList.remove('drag-over');}
function handleDrop(e){e.preventDefault();document.getElementById('upload-zone').classList.remove('drag-over');processFiles(Array.from(e.dataTransfer.files));}

function processFiles(files){
  const allowed=['image/jpeg','image/png','image/webp','image/gif'];
  files=files.filter(f=>allowed.includes(f.type)&&f.size<=5*1024*1024);
  if(!files.length){showToast('Format ou taille non supportés (max 5 Mo)');return;}
  let done=0;
  files.forEach(file=>{
    const reader=new FileReader();
    reader.onload=e=>{
      store.mediaLibrary.push({id:Date.now()+Math.random(),name:file.name.replace(/\.[^.]+$/,''),url:e.target.result,dataUrl:e.target.result});
      done++;if(done===files.length){renderMediaGallery();renderDashboard();showToast(`${done} image(s) importée(s)`);}
    };reader.readAsDataURL(file);
  });
}

function renderMediaGallery(){
  const grid=document.getElementById('media-gallery');
  const empty=document.getElementById('media-empty');
  const count=document.getElementById('media-count');
  if(!store.mediaLibrary.length){grid.innerHTML='';empty.style.display='block';count.textContent='0';return;}
  empty.style.display='none';count.textContent=store.mediaLibrary.length;
  grid.innerHTML=store.mediaLibrary.map(m=>`
    <div class="media-item" id="mi-${m.id}" onclick="toggleMediaSelect('${m.id}')">
      <img src="${m.dataUrl}" alt="${m.name}" loading="lazy">
      <div class="media-check">✓</div>
      <div class="media-item-name">${m.name}</div>
      <div class="media-item-actions"><button class="btn-sm danger" onclick="event.stopPropagation();deleteSingleMedia('${m.id}')" style="padding:5px 10px;font-size:.7rem">🗑</button></div>
    </div>`).join('');
  updateDeleteBtn();
}

function toggleMediaSelect(id){document.getElementById(`mi-${id}`)?.classList.toggle('selected');updateDeleteBtn();}
function updateDeleteBtn(){
  const sel=document.querySelectorAll('#media-gallery .media-item.selected');
  const btn=document.getElementById('btn-delete-selected');
  btn.style.display=sel.length?'':'none';
  if(sel.length)btn.innerHTML=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;margin-right:5px"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg> Supprimer (${sel.length})`;
}
function clearMediaSelection(){document.querySelectorAll('#media-gallery .media-item.selected').forEach(el=>el.classList.remove('selected'));updateDeleteBtn();}
function deleteSelectedMedia(){
  const ids=[...document.querySelectorAll('#media-gallery .media-item.selected')].map(el=>el.id.replace('mi-',''));
  if(!ids.length)return;if(!confirm(`Supprimer ${ids.length} image(s) ?`))return;
  store.mediaLibrary=store.mediaLibrary.filter(m=>!ids.includes(String(m.id)));
  renderMediaGallery();renderDashboard();showToast(`${ids.length} image(s) supprimée(s)`);
}
function deleteSingleMedia(id){
  if(!confirm('Supprimer cette image ?'))return;
  store.mediaLibrary=store.mediaLibrary.filter(m=>String(m.id)!==String(id));
  renderMediaGallery();renderDashboard();showToast('Image supprimée');
}

function openMediaPicker(target){
  pickerTarget=target;pickerSelectedId=null;
  const grid=document.getElementById('media-picker-grid');
  const empty=document.getElementById('media-picker-empty');
  document.getElementById('picker-selected-label').textContent='Aucune image sélectionnée';
  if(!store.mediaLibrary.length){grid.innerHTML='';empty.style.display='block';}
  else{
    empty.style.display='none';
    grid.innerHTML=store.mediaLibrary.map(m=>`
      <div class="media-item" id="pick-${m.id}" onclick="selectPickerItem('${m.id}')">
        <img src="${m.dataUrl}" alt="${m.name}" loading="lazy">
        <div class="media-check">✓</div>
        <div class="media-item-name">${m.name}</div>
      </div>`).join('');
  }
  openModal('media-picker-overlay');
}
function selectPickerItem(id){
  document.querySelectorAll('#media-picker-grid .media-item').forEach(el=>el.classList.remove('selected'));
  document.getElementById(`pick-${id}`)?.classList.add('selected');
  pickerSelectedId=id;
  const m=store.mediaLibrary.find(x=>String(x.id)===String(id));
  document.getElementById('picker-selected-label').textContent=m?`Sélectionnée : ${m.name}`:'Aucune image sélectionnée';
}
function confirmMediaPick(){
  if(!pickerSelectedId){showToast('Choisissez une image');return;}
  const m=store.mediaLibrary.find(x=>String(x.id)===String(pickerSelectedId));
  if(!m)return;
  if(pickerTarget==='product'){document.getElementById('pm-img').value=m.dataUrl;setProductImagePreview(m.dataUrl);}
  else if(pickerTarget==='collection'){
    document.getElementById('cm-img').value=m.dataUrl;
    const wrap=document.getElementById('cm-img-preview');
    wrap.classList.add('has-img');document.getElementById('cm-img-preview-img').src=m.dataUrl;
  }
  closeModal('media-picker-overlay');
}

/* ===== SEARCH ===== */
function toggleSearch(){
  const overlay=document.getElementById('search-overlay');
  const isOpen=overlay.classList.contains('open');
  if(isOpen){closeSearch();}
  else{overlay.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>{document.getElementById('search-input').focus();},80);}
}
function closeSearch(){
  document.getElementById('search-overlay').classList.remove('open');
  document.body.style.overflow='';
  document.getElementById('search-input').value='';
  document.getElementById('search-results').innerHTML='';
  document.getElementById('search-clear').classList.remove('visible');
  document.getElementById('search-hints').style.display='';
}
function closeSearchOnBg(e){if(e.target===document.getElementById('search-overlay'))closeSearch();}
function clearSearch(){
  document.getElementById('search-input').value='';
  document.getElementById('search-results').innerHTML='';
  document.getElementById('search-clear').classList.remove('visible');
  document.getElementById('search-hints').style.display='';
  document.getElementById('search-input').focus();
}
function handleSearchKey(e){if(e.key==='Escape')closeSearch();}
function runHint(q){
  document.getElementById('search-input').value=q;
  handleSearch(q);
}
function highlight(text,q){
  if(!q)return text;
  const re=new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'gi');
  return text.replace(re,'<mark>$1</mark>');
}
function handleSearch(q){
  const input=q.trim().toLowerCase();
  const clearBtn=document.getElementById('search-clear');
  const hintsEl=document.getElementById('search-hints');
  const resultsEl=document.getElementById('search-results');
  clearBtn.classList.toggle('visible',input.length>0);
  if(!input){resultsEl.innerHTML='';hintsEl.style.display='';return;}
  hintsEl.style.display='none';
  // Search products
  const prodResults=store.products.filter(p=>
    p.name.toLowerCase().includes(input)||
    p.cat.toLowerCase().includes(input)||
    p.desc.toLowerCase().includes(input)||
    (p.fullDesc&&p.fullDesc.toLowerCase().includes(input))
  );
  // Search collections
  const collResults=store.collections.filter(c=>
    c.name.toLowerCase().includes(input)||
    (c.desc&&c.desc.toLowerCase().includes(input))
  );
  if(!prodResults.length&&!collResults.length){
    resultsEl.innerHTML=`<div class="search-no-result">Aucun résultat pour "<strong style="color:rgba(255,255,255,.7)">${q}</strong>"</div>`;
    return;
  }
  let html='';
  if(collResults.length){
    html+=`<div class="search-section-label">Collections</div>`;
    html+=collResults.map(c=>`
      <div class="search-result-item" onclick="closeSearch();setTimeout(()=>openCollPanel(${c.id}),200)">
        <div class="search-result-thumb" style="background:${c.img?'var(--ink)':c.color}">${c.img?`<img src="${c.img}" alt="${c.name}" loading="lazy">`:(collIcons[c.name]||'')}</div>
        <div class="search-result-info">
          <div class="search-result-name">${highlight(c.name,q)}</div>
          <div class="search-result-cat">${c.sub}</div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>`).join('');
  }
  if(prodResults.length){
    html+=`<div class="search-section-label">Produits</div>`;
    html+=prodResults.slice(0,8).map(p=>`
      <div class="search-result-item" onclick="closeSearch();setTimeout(()=>{scrollToSection('#products');filterProducts(document.querySelector('.filter-btn'),\\'\\');},200)">
        <div class="search-result-thumb">${p.img?`<img src="${p.img}" alt="${p.name}" loading="lazy">`:`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:8px">${getCatSVG(p.cat)}</div>`}</div>
        <div class="search-result-info">
          <div class="search-result-name">${highlight(p.name,q)}</div>
          <div class="search-result-cat">${p.cat}${!p.inStock?' · <span style="color:#f43f7a">Épuisé</span>':''}</div>
        </div>
        <div class="search-result-price">${p.price.toFixed(2).replace('.',',')} €</div>
      </div>`).join('');
    if(prodResults.length>8)html+=`<div class="search-section-label" style="text-align:center;padding:10px">${prodResults.length-8} autres résultats…</div>`;
  }
  resultsEl.innerHTML=html;
}

function initStore(){
  // Keyboard shortcut Ctrl+K / Cmd+K to open search
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();toggleSearch();}
    if(e.key==='Escape'&&document.getElementById('search-overlay').classList.contains('open'))closeSearch();
  });
  const heroBgImg=document.getElementById('hero-bg-img');
  if(heroBgImg){
    if(heroBgImg.complete&&heroBgImg.naturalWidth>0)heroBgImg.classList.add('loaded');
    else heroBgImg.addEventListener('load',()=>heroBgImg.classList.add('loaded'));
  }
  // Initial render
  createParticles();renderCollections();renderProducts();renderTestimonials();renderFilterButtons();updateCartUI();
  // Restore sidebar state
  restoreSidebarState();
  // Re-render admin on resize (table ↔ cards)
  let lastMobile=isMobile();
  window.addEventListener('resize',()=>{
    const nowMobile=isMobile();
    if(nowMobile!==lastMobile){
      lastMobile=nowMobile;
      if(document.getElementById('admin-dashboard').classList.contains('active')){
        renderAdminProducts();renderAdminCollections();renderAdminTestimonials();
      }
    }
  });
  const header=document.getElementById('main-header');
  window.addEventListener('scroll',()=>{
    if(window.scrollY>60){header.classList.remove('top');header.classList.add('scrolled');}
    else{header.classList.remove('scrolled');header.classList.add('top');}
  });
  setTimeout(()=>document.getElementById('loader')?.classList.add('hidden'),0);
  const navLinks=document.querySelectorAll('nav a[data-section]');
  const sections=document.querySelectorAll('section[id]');
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(a=>a.classList.remove('active'));
        const link=document.querySelector(`nav a[data-section="${entry.target.id}"]`);
        if(link)link.classList.add('active');
      }
    });
  },{rootMargin:'-40% 0px -55% 0px',threshold:0});
  sections.forEach(s=>observer.observe(s));
  const reveal=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateY(0)';reveal.unobserve(entry.target);}
    });
  },{threshold:.1,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.product-card,.testimonial-card,.feature-card,.coll-card,.value-item,.av-card').forEach(el=>{
    el.style.opacity='0';el.style.transform='translateY(28px)';el.style.transition='opacity .6s ease, transform .6s ease';
    reveal.observe(el);
  });
}

function createParticles(){
  const c=document.getElementById('particles');
  const colors=['rgba(244,63,122,0.6)','rgba(59,130,246,0.5)','rgba(255,255,255,0.3)'];
  for(let i=0;i<18;i++){
    const p=document.createElement('div');p.className='particle';
    const color=colors[Math.floor(Math.random()*colors.length)];
    const size=1+Math.random()*2.5;
    p.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;background:${color};animation-duration:${10+Math.random()*14}s;animation-delay:${-Math.random()*24}s;border-radius:50%`;
    c.appendChild(p);
  }
}

const collIcons={
  'Aphrodisiaques Femmes':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  'Hygiène Féminine':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  'Thés & Détox':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/></svg>',
  'Bonbons Excitants':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/></svg>',
  'Chaîne de Taille':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><line x1="9" y1="12" x2="15" y2="12"/></svg>',
  'Aphrodisiaques Hommes':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="6"/><path d="M22 2l-6 6"/><path d="M16 2h6v6"/></svg>',
};

function renderCollections(){
  document.getElementById('collections-grid').innerHTML=store.collections.map(c=>`
    <div class="coll-card" style="background:${c.img?'var(--ink)':c.color}" onclick="openCollPanel(${c.id})">
      ${c.img?`<img class="coll-bg-img" src="${c.img}" alt="${c.name}" loading="lazy" onerror="this.style.display='none'">`:''}
      <div class="coll-gradient"></div>
      <div class="coll-icon-wrap">${collIcons[c.name]||''}&nbsp;${c.icon}</div>
      <div class="coll-content">
        <div class="coll-name">${c.name}</div>
        <div class="coll-sub">${c.sub}</div>
        <div class="coll-arrow">Explorer</div>
      </div>
    </div>`).join('');
}

function renderFilterButtons(){
  const cats=[...new Set(store.products.map(p=>p.cat))];
  document.getElementById('products-filter').innerHTML=
    `<button class="filter-btn active" onclick="filterProducts(this,'')">Tous</button>`+
    cats.map(c=>`<button class="filter-btn" onclick="filterProducts(this,'${c}')">${c}</button>`).join('');
}

function filterProducts(btn,cat){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderProducts(cat);
}

function getCatSVG(cat){
  const icons={
    'Aphrodisiaques Femmes':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f43f7a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    'Hygiène Féminine':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    'Thés & Détox':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    'Bonbons Excitants':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f43f7a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    'Chaîne de Taille':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="12" r="3"/><line x1="9" y1="12" x2="15" y2="12"/><path d="M3 7l3 5-3 5"/><path d="M21 7l-3 5 3 5"/></svg>',
    'Aphrodisiaques Hommes':'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="6"/><path d="M22 2l-6 6"/><path d="M16 2h6v6"/></svg>',
  };
  return icons[cat]||'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#8892b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/></svg>';
}

function renderProducts(cat=''){
  const filtered=cat?store.products.filter(p=>p.cat===cat):store.products;
  document.getElementById('products-grid').innerHTML=filtered.map(p=>`
    <div class="product-card">
      <div class="product-img">
        ${p.img?`<img src="${p.img}" alt="${p.name}" loading="lazy" onload="this.classList.add('loaded')" onerror="this.style.display='none'">`:''}
        <span class="product-emoji" style="${p.img?'display:none':''}">${getCatSVG(p.cat)}</span>
        <div class="product-img-overlay"></div>
        ${p.badge?`<span class="product-badge ${p.badge==='Nouveau'?'new':'hot'}">${p.badge}</span>`:''}
        ${!p.inStock?`<span class="product-badge out" style="left:auto;right:12px">Épuisé</span>`:''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">${p.price.toFixed(2).replace('.',',')} €</div>
          ${p.inStock?`<button class="btn-add" onclick="addToCart(${p.id})" title="Ajouter au panier">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>`:''}
        </div>
      </div>
    </div>`).join('');
}

function renderTestimonials(){
  document.getElementById('testimonials-grid').innerHTML=store.testimonials.map(t=>`
    <div class="testimonial-card">
      <div class="quote-mark">"</div>
      <div class="stars">${Array(t.stars).fill('<div class="star"></div>').join('')}${Array(5-t.stars).fill('<div class="star empty"></div>').join('')}</div>
      <div class="testimonial-text">"${t.text}"</div>
      <div class="testimonial-author">
        <div class="author-avatar">${t.avatar||t.name[0]}</div>
        <div><div class="author-name">${t.name}</div><div class="author-date">${t.date}</div></div>
      </div>
    </div>`).join('');
}

function addToCart(productId){
  const p=store.products.find(x=>x.id===productId);if(!p||!p.inStock)return;
  const existing=cart.find(x=>x.id===productId);
  if(existing)existing.qty++;else cart.push({...p,qty:1});
  updateCartUI();showToast(`${p.name} ajouté au panier`);
}
function removeFromCart(productId){cart=cart.filter(x=>x.id!==productId);updateCartUI();renderCartItems()}
function changeQty(productId,delta){
  const item=cart.find(x=>x.id===productId);if(!item)return;
  item.qty+=delta;
  if(item.qty<=0)removeFromCart(productId);else{updateCartUI();renderCartItems()}
}
function updateCartUI(){
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const count=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cart-count').textContent=count;
  document.getElementById('cart-total').textContent=total.toFixed(2).replace('.',',')+' €';
  const remaining=store.freeShipping-total;
  const msg=document.getElementById('free-ship-msg');
  if(total>=store.freeShipping)msg.innerHTML='<span>Livraison gratuite !</span>';
  else if(total>0)msg.textContent=`Plus que ${remaining.toFixed(2).replace('.',',')}€ pour la livraison gratuite`;
  else msg.textContent=`Livraison gratuite dès ${store.freeShipping}€`;
}
function renderCartItems(){
  const c=document.getElementById('cart-items');
  if(cart.length===0){c.innerHTML=`<div class="cart-empty"><span class="empty-icon">◻</span><p>Votre panier est vide</p><p style="font-size:.8rem;margin-top:6px">Explorez nos produits !</p></div>`;return}
  c.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <div class="cart-item-img">${item.img?`<img src="${item.img}" alt="">`:`<span>${item.icon}</span>`}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price*item.qty).toFixed(2).replace('.',',')} €</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
    </div>`).join('');
}
function openCart(){renderCartItems();document.getElementById('cart-overlay').classList.add('open');document.getElementById('cart-sidebar').classList.add('open');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('cart-overlay').classList.remove('open');document.getElementById('cart-sidebar').classList.remove('open');document.body.style.overflow=''}

function getWANumber(){return store.whatsapp.replace(/\s/g,'')}
function orderWhatsApp(productId){
  const p=store.products.find(x=>x.id===productId);if(!p)return;
  window.open(`https://wa.me/${getWANumber()}?text=${encodeURIComponent(`Bonjour Wonen's ! 🌸\n\nJe souhaite commander :\n\n${p.icon} *${p.name}*\nPrix : ${p.price.toFixed(2).replace('.',',')} €\n\nPouvez-vous me confirmer la disponibilité ? Merci !`)}`, '_blank');
}
function checkoutWhatsApp(){
  if(cart.length===0){showToast('Votre panier est vide !');return}
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  let msg=`Bonjour Wonen's !\n\nJe souhaite passer commande :\n\n`;
  cart.forEach(item=>{msg+=`${item.icon} *${item.name}* x${item.qty} — ${(item.price*item.qty).toFixed(2).replace('.',',')} €\n`});
  msg+=`\n*Total : ${total.toFixed(2).replace('.',',')} €*\n\nPouvez-vous confirmer ma commande ? Merci !`;
  window.open(`https://wa.me/${getWANumber()}?text=${encodeURIComponent(msg)}`, '_blank');
}
function openWhatsApp(msg){window.open(`https://wa.me/${getWANumber()}?text=${encodeURIComponent(msg)}`, '_blank')}

function scrollToSection(selector){const el=document.querySelector(selector);if(el)el.scrollIntoView({behavior:'smooth'})}
function scrollToTop(){window.scrollTo({top:0,behavior:'smooth'})}
function toggleMobileNav(){document.getElementById('mobile-nav').classList.toggle('open')}

let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800);
}

function doLogin(){
  const u=document.getElementById('login-user').value.trim();
  const p=document.getElementById('login-pass').value;
  const errEl=document.getElementById('login-error');
  const btn=document.getElementById('btn-login');
  if(!u||!p){errEl.textContent='Veuillez remplir tous les champs.';errEl.style.display='block';return}
  if(u===store.adminUser&&p===store.adminPass){
    isAuthenticated=true;errEl.style.display='none';
    btn.textContent='✓ Connexion…';btn.style.background='linear-gradient(135deg,#25D366,#128C7E)';
    setTimeout(()=>{btn.textContent='Se connecter';btn.style.background='';showView('admin-dashboard')},700);
  }else{
    isAuthenticated=false;btn.textContent='Se connecter';btn.style.background='';
    errEl.textContent='Identifiant ou mot de passe incorrect.';errEl.style.display='block';
    const card=document.querySelector('.login-card');card.style.animation='shake .4s ease';
    setTimeout(()=>card.style.animation='',400);
  }
}
document.getElementById('login-pass').addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()});
document.getElementById('login-user').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('login-pass').focus()});

function doLogout(){isAuthenticated=false;showView('store-view');showToast('Déconnexion réussie')}

function renderDashboard(){
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v};
  set('stat-products',store.products.filter(p=>p.inStock).length);
  set('stat-collections',store.collections.length);
  set('stat-testimonials',store.testimonials.length);
  set('stat-media',store.mediaLibrary.length);
  const setCount=(id,n,label)=>{const el=document.getElementById(id);if(el)el.textContent=`${n} ${label}${n>1?'s':''}`};
  setCount('dash-prod-count',store.products.length,'produit');
  setCount('dash-coll-count',store.collections.length,'collection');
  setCount('dash-testi-count',store.testimonials.length,'témoignage');
  setCount('dash-media-count',store.mediaLibrary.length,'image');
}

function populateCategoryFilter(){
  const cats=[...new Set(store.products.map(p=>p.cat))];
  document.getElementById('product-filter-cat').innerHTML=`<option value="">Toutes catégories</option>`+cats.map(c=>`<option value="${c}">${c}</option>`).join('');
}

function isMobile(){return window.innerWidth<=767}

function renderAdminProducts(){
  const search=document.getElementById('product-search')?.value.toLowerCase()||'';
  const cat=document.getElementById('product-filter-cat')?.value||'';
  const list=store.products.filter(p=>(!cat||p.cat===cat)&&(!search||p.name.toLowerCase().includes(search)||p.cat.toLowerCase().includes(search)));
  document.getElementById('products-count').textContent=`${list.length} produit(s)`;
  if(isMobile()){
    // Rendu en cartes sur mobile
    document.getElementById('admin-products-table').outerHTML='';
    const wrap=document.querySelector('#dash-products .table-wrap');
    wrap.innerHTML=`<div class="admin-mobile-list" id="admin-products-table">`+
    list.map(p=>`
      <div class="admin-item-card">
        <div class="aic-left">
          ${p.img?`<img class="aic-img" src="${p.img}" alt="">`:`<div class="aic-img aic-icon">${getCatSVG(p.cat)}</div>`}
          <div class="aic-info">
            <div class="aic-name">${p.name}${p.badge?` <span class="td-badge active">${p.badge}</span>`:''}</div>
            <div class="aic-meta">${p.cat}</div>
            <div class="aic-price">${p.price.toFixed(2).replace('.',',')} €
              <span class="td-badge ${p.inStock?'active':'out'}" style="margin-left:6px">${p.inStock?'En stock':'Épuisé'}</span>
            </div>
          </div>
        </div>
        <div class="aic-actions">
          <button class="btn-sm outline" onclick="editProduct(${p.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <button class="btn-sm danger" onclick="deleteItem('products',${p.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
        </div>
      </div>`).join('')+`</div>`;
  } else {
    const tableEl=document.getElementById('admin-products-table');
    if(!tableEl||tableEl.tagName!=='TABLE'){
      const wrap=document.querySelector('#dash-products .table-wrap');
      wrap.innerHTML=`<table class="data-table" id="admin-products-table"></table>`;
    }
    document.getElementById('admin-products-table').innerHTML=
      `<thead><tr><th>Image</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Statut</th><th>Actions</th></tr></thead><tbody>`+
      list.map(p=>`<tr>
        <td>${p.img?`<img class="td-img" src="${p.img}" alt="">`:`<span style="font-size:1.5rem">${p.icon}</span>`}</td>
        <td><strong>${p.name}</strong>${p.badge?` <span class="td-badge active" style="margin-left:6px">${p.badge}</span>`:''}</td>
        <td>${p.cat}</td><td>${p.price.toFixed(2).replace('.',',')} €</td>
        <td><span class="td-badge ${p.inStock?'active':'out'}">${p.inStock?'En stock':'Épuisé'}</span></td>
        <td><div class="td-actions"><button class="btn-sm outline" onclick="editProduct(${p.id})">✏️ Éditer</button><button class="btn-sm danger" onclick="deleteItem('products',${p.id})">🗑</button></div></td>
      </tr>`).join('')+`</tbody>`;
  }
}

function renderAdminCollections(){
  if(isMobile()){
    const wrap=document.querySelector('#dash-collections .table-wrap');
    wrap.innerHTML=`<div class="admin-mobile-list" id="admin-collections-table">`+
    store.collections.map(c=>`
      <div class="admin-item-card">
        <div class="aic-left">
          <div class="aic-img aic-icon" style="background:var(--ink);display:flex;align-items:center;justify-content:center">${collIcons[c.name]||'<span style="color:white;font-size:.8rem">'+c.icon+'</span>'}</div>
          <div class="aic-info">
            <div class="aic-name">${c.name}</div>
            <div class="aic-meta">${c.sub}</div>
          </div>
        </div>
        <div class="aic-actions">
          <button class="btn-sm outline" onclick="editCollection(${c.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <button class="btn-sm danger" onclick="deleteItem('collections',${c.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
        </div>
      </div>`).join('')+`</div>`;
  } else {
    const wrap=document.querySelector('#dash-collections .table-wrap');
    wrap.innerHTML=`<table class="data-table" id="admin-collections-table"></table>`;
    document.getElementById('admin-collections-table').innerHTML=
      `<thead><tr><th></th><th>Nom</th><th>Sous-titre</th><th>Actions</th></tr></thead><tbody>`+
      store.collections.map(c=>`<tr><td><span class="td-icon">${c.icon}</span></td><td><strong>${c.name}</strong></td><td>${c.sub}</td><td><div class="td-actions"><button class="btn-sm outline" onclick="editCollection(${c.id})">✏️ Éditer</button><button class="btn-sm danger" onclick="deleteItem('collections',${c.id})">🗑</button></div></td></tr>`).join('')+`</tbody>`;
  }
}

function renderAdminTestimonials(){
  if(isMobile()){
    const wrap=document.querySelector('#dash-testimonials .table-wrap');
    wrap.innerHTML=`<div class="admin-mobile-list" id="admin-testimonials-table">`+
    store.testimonials.map(tm=>`
      <div class="admin-item-card">
        <div class="aic-left">
          <div class="aic-avatar">${tm.avatar||tm.name[0]}</div>
          <div class="aic-info">
            <div class="aic-name">${tm.name} <span style="color:var(--pink);font-size:.75rem">${'★'.repeat(tm.stars)}</span></div>
            <div class="aic-meta" style="white-space:normal;max-width:180px">${tm.text.slice(0,60)}${tm.text.length>60?'…':''}</div>
            <div class="aic-meta">${tm.date}</div>
          </div>
        </div>
        <div class="aic-actions">
          <button class="btn-sm outline" onclick="editTestimonial(${tm.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
          <button class="btn-sm danger" onclick="deleteItem('testimonials',${tm.id})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
        </div>
      </div>`).join('')+`</div>`;
  } else {
    const wrap=document.querySelector('#dash-testimonials .table-wrap');
    wrap.innerHTML=`<table class="data-table" id="admin-testimonials-table"></table>`;
    document.getElementById('admin-testimonials-table').innerHTML=
      `<thead><tr><th>Client</th><th>Témoignage</th><th>Note</th><th>Date</th><th>Actions</th></tr></thead><tbody>`+
      store.testimonials.map(tm=>`<tr><td><strong>${tm.name}</strong></td><td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${tm.text}</td><td>${'★'.repeat(tm.stars)}</td><td>${tm.date}</td><td><div class="td-actions"><button class="btn-sm outline" onclick="editTestimonial(${tm.id})">✏️ Éditer</button><button class="btn-sm danger" onclick="deleteItem('testimonials',${tm.id})">🗑</button></div></td></tr>`).join('')+`</tbody>`;
  }
}

function openModal(id){document.getElementById(id).classList.add('open');document.body.style.overflow='hidden'}
function closeModal(id){document.getElementById(id).classList.remove('open');document.body.style.overflow='';editingId=null;editingType=null}

function openProductModal(product=null){
  const cats=[...new Set(store.collections.map(c=>c.name))];
  document.getElementById('pm-cat').innerHTML=cats.map(c=>`<option value="${c}">${c}</option>`).join('');
  if(product){
    document.getElementById('product-modal-title').textContent='Modifier le produit';
    document.getElementById('pm-name').value=product.name;document.getElementById('pm-cat').value=product.cat;
    document.getElementById('pm-price').value=product.price;document.getElementById('pm-desc').value=product.desc;
    document.getElementById('pm-icon').value=product.icon;document.getElementById('pm-badge').value=product.badge;
    document.getElementById('pm-img').value=product.img||'';setProductImagePreview(product.img||'');
    editingId=product.id;
  }else{
    document.getElementById('product-modal-title').textContent='Ajouter un produit';
    ['pm-name','pm-price','pm-desc'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('pm-icon').value='🛍';document.getElementById('pm-badge').value='';
    document.getElementById('pm-img').value='';setProductImagePreview('');
  }
  openModal('product-modal-overlay');
}
function setProductImagePreview(url){
  const wrap=document.getElementById('pm-img-preview');
  if(url){wrap.classList.add('has-img');document.getElementById('pm-img-preview-img').src=url;}
  else{wrap.classList.remove('has-img');document.getElementById('pm-img-preview-img').src='';}
}
function clearProductImage(){document.getElementById('pm-img').value='';setProductImagePreview('');}
function clearCollectionImage(){document.getElementById('cm-img').value='';document.getElementById('cm-img-preview').classList.remove('has-img');document.getElementById('cm-img-preview-img').src='';}

function editProduct(id){const p=store.products.find(x=>x.id===id);if(p)openProductModal(p)}
function saveProduct(){
  const name=document.getElementById('pm-name').value.trim();
  const price=parseFloat(document.getElementById('pm-price').value);
  if(!name||isNaN(price)){showToast('Remplissez les champs obligatoires.');return}
  const img=document.getElementById('pm-img').value||'';
  const data={name,price,cat:document.getElementById('pm-cat').value,desc:document.getElementById('pm-desc').value,icon:document.getElementById('pm-icon').value||'🛍',badge:document.getElementById('pm-badge').value,inStock:document.getElementById('pm-badge').value!=='Épuisé',img};
  if(editingId){const idx=store.products.findIndex(x=>x.id===editingId);store.products[idx]={...store.products[idx],...data};showToast('Produit modifié')}
  else{data.id=Date.now();store.products.push(data);showToast('Produit ajouté')}
  closeModal('product-modal-overlay');renderAdminProducts();renderProducts();renderFilterButtons();renderDashboard();
}

function openCollectionModal(coll=null){
  if(coll){
    document.getElementById('collection-modal-title').textContent='Modifier la collection';
    document.getElementById('cm-name').value=coll.name;document.getElementById('cm-sub').value=coll.sub;
    document.getElementById('cm-icon').value=coll.icon;document.getElementById('cm-color').value=coll.color;
    document.getElementById('cm-img').value=coll.img||'';
    const wrap=document.getElementById('cm-img-preview');
    if(coll.img){wrap.classList.add('has-img');document.getElementById('cm-img-preview-img').src=coll.img;}
    else{wrap.classList.remove('has-img');}
    editingId=coll.id;
  }else{
    document.getElementById('collection-modal-title').textContent='Ajouter une collection';
    ['cm-name','cm-sub'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('cm-icon').value='';document.getElementById('cm-color').value='linear-gradient(160deg,#0a0a0f,#1a1a3e)';
    document.getElementById('cm-img').value='';document.getElementById('cm-img-preview').classList.remove('has-img');
  }
  openModal('collection-modal-overlay');
}
function editCollection(id){const c=store.collections.find(x=>x.id===id);if(c)openCollectionModal(c)}
function saveCollection(){
  const name=document.getElementById('cm-name').value.trim();
  if(!name){showToast('Le nom est obligatoire.');return}
  const data={name,sub:document.getElementById('cm-sub').value,icon:document.getElementById('cm-icon').value||'🌸',color:document.getElementById('cm-color').value||'linear-gradient(160deg,#0a0a0f,#1a1a3e)',img:document.getElementById('cm-img').value||''};
  if(editingId){const idx=store.collections.findIndex(x=>x.id===editingId);store.collections[idx]={...store.collections[idx],...data};showToast('Collection modifiée')}
  else{data.id=Date.now();store.collections.push(data);showToast('Collection ajoutée')}
  closeModal('collection-modal-overlay');renderAdminCollections();renderCollections();renderDashboard();
}

let tmCaptures=[];

function switchTmTab(tab){
  document.getElementById('tm-tab-text').classList.toggle('active',tab==='text');
  document.getElementById('tm-tab-capture').classList.toggle('active',tab==='capture');
  document.getElementById('tm-panel-text').style.display=tab==='text'?'block':'none';
  document.getElementById('tm-panel-capture').style.display=tab==='capture'?'block':'none';
}

function handleTmFiles(e){processTmFiles(Array.from(e.target.files));e.target.value='';}
function handleTmDrop(e){e.preventDefault();processTmFiles(Array.from(e.dataTransfer.files));}
function processTmFiles(files){
  files.filter(f=>f.type.startsWith('image/')&&f.size<=8*1024*1024).forEach(file=>{
    const reader=new FileReader();
    reader.onload=ev=>{tmCaptures.push(ev.target.result);renderTmPreviews();};
    reader.readAsDataURL(file);
  });
}
function renderTmPreviews(){
  document.getElementById('tm-previews').innerHTML=tmCaptures.map((url,i)=>`
    <div class="tm-preview-item"><img src="${url}" alt="capture"><button class="tm-preview-del" onclick="removeTmCapture(${i})">✕</button></div>`).join('');
}
function removeTmCapture(idx){tmCaptures.splice(idx,1);renderTmPreviews();}

function openLightbox(src){
  document.getElementById('capture-lightbox-img').src=src;
  document.getElementById('capture-lightbox').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  document.getElementById('capture-lightbox').classList.remove('open');
  document.body.style.overflow='';
}

function openTestimonialModal(tm=null){
  tmCaptures=[];switchTmTab('text');renderTmPreviews();
  if(tm){
    document.getElementById('testimonial-modal-title').textContent='Modifier le témoignage';
    document.getElementById('tm-name').value=tm.name||'';
    document.getElementById('tm-name-cap').value=tm.name||'';
    document.getElementById('tm-text').value=tm.text||'';
    document.getElementById('tm-stars').value=tm.stars||5;
    document.getElementById('tm-date').value=tm.date||'';
    document.getElementById('tm-date-cap').value=tm.date||'';
    if(tm.captures&&tm.captures.length){tmCaptures=[...tm.captures];renderTmPreviews();switchTmTab('capture');}
    editingId=tm.id;
  }else{
    document.getElementById('testimonial-modal-title').textContent='Ajouter un témoignage';
    ['tm-name','tm-text','tm-date','tm-name-cap','tm-date-cap'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('tm-stars').value='5';editingId=null;
  }
  openModal('testimonial-modal-overlay');
}
function editTestimonial(id){const t=store.testimonials.find(x=>x.id===id);if(t)openTestimonialModal(t)}
function saveTestimonial(){
  const isCapture=document.getElementById('tm-tab-capture').classList.contains('active');
  if(isCapture){
    const name=document.getElementById('tm-name-cap').value.trim();
    if(!name){showToast('Le nom est obligatoire.');return}
    if(!tmCaptures.length&&!editingId){showToast('Ajoutez au moins une capture.');return}
    const data={name,text:'',stars:5,date:document.getElementById('tm-date-cap').value,avatar:name[0].toUpperCase(),captures:tmCaptures.length?[...tmCaptures]:(editingId?store.testimonials.find(x=>x.id===editingId)?.captures||[]:[] )};
    if(editingId){const idx=store.testimonials.findIndex(x=>x.id===editingId);store.testimonials[idx]={...store.testimonials[idx],...data};showToast('Témoignage modifié')}
    else{data.id=Date.now();store.testimonials.push(data);showToast('Capture ajoutée')}
  }else{
    const name=document.getElementById('tm-name').value.trim();
    const text=document.getElementById('tm-text').value.trim();
    if(!name||!text){showToast('Remplissez les champs obligatoires.');return}
    const data={name,text,stars:parseInt(document.getElementById('tm-stars').value),date:document.getElementById('tm-date').value,avatar:name[0].toUpperCase(),captures:[]};
    if(editingId){const idx=store.testimonials.findIndex(x=>x.id===editingId);store.testimonials[idx]={...store.testimonials[idx],...data};showToast('Témoignage modifié')}
    else{data.id=Date.now();store.testimonials.push(data);showToast('Témoignage ajouté')}
  }
  tmCaptures=[];closeModal('testimonial-modal-overlay');renderAdminTestimonials();renderTestimonials();renderDashboard();
}

function deleteItem(type,id){
  if(!confirm('Supprimer cet élément ?'))return;
  store[type]=store[type].filter(x=>x.id!==id);
  if(type==='products'){renderAdminProducts();renderProducts();renderFilterButtons()}
  if(type==='collections'){renderAdminCollections();renderCollections()}
  if(type==='testimonials'){renderAdminTestimonials();renderTestimonials()}
  renderDashboard();showToast('Élément supprimé');
}

function submitContactForm(){
  const prenom=document.getElementById('cf-prenom').value.trim();
  const nom=document.getElementById('cf-nom').value.trim();
  const email=document.getElementById('cf-email').value.trim();
  const sujet=document.getElementById('cf-sujet').value;
  const message=document.getElementById('cf-message').value.trim();
  const consent=document.getElementById('cf-consent').checked;
  if(!prenom||!nom){showToast('Veuillez entrer votre prénom et nom.');return}
  if(!email||!email.includes('@')){showToast('Veuillez entrer un e-mail valide.');return}
  if(!sujet){showToast('Veuillez choisir un sujet.');return}
  if(!message){showToast('Veuillez écrire votre message.');return}
  if(!consent){showToast('Veuillez accepter la politique de confidentialité.');return}
  const waMsg=`*Nouveau message — Wonen's*\n\n👤 *Nom :* ${prenom} ${nom}\n*E-mail :* ${email}\n*Sujet :* ${sujet}\n\n*Message :*\n${message}`;
  document.getElementById('contact-form-body').style.display='none';
  document.getElementById('form-success').style.display='block';
  setTimeout(()=>openWhatsApp(waMsg),800);
}

function saveSettings(){
  const wa=document.getElementById('settings-wa').value.trim();
  const fs=parseInt(document.getElementById('settings-free-ship').value);
  const user=document.getElementById('settings-user').value.trim();
  const pass=document.getElementById('settings-pass').value;
  if(wa)store.whatsapp=wa;if(!isNaN(fs))store.freeShipping=fs;if(user)store.adminUser=user;if(pass)store.adminPass=pass;
  showToast('Paramètres sauvegardés');
}

function openCollPanel(collId){
  const c=store.collections.find(x=>x.id===collId);if(!c)return;
  document.getElementById('cp-hero-img').src=c.img||'';
  document.getElementById('cp-hero-img').style.display=c.img?'block':'none';
  document.getElementById('cp-hero').style.background=c.img?'var(--ink)':c.color;
  document.getElementById('cp-badge').textContent='Collection';
  document.getElementById('cp-title').textContent=c.name;
  document.getElementById('cp-sub').textContent=c.sub;
  document.getElementById('cp-desc').textContent=c.desc||'Découvrez notre sélection de produits pour cette collection.';
  const benEl=document.getElementById('cp-benefits');
  if(c.benefits&&c.benefits.length){benEl.innerHTML=c.benefits.map(b=>`<div class="cp-benefit">${b}</div>`).join('');benEl.style.display='grid';}
  else{benEl.style.display='none';}
  const prods=store.products.filter(p=>p.cat===c.name);
  document.getElementById('cp-products-count').textContent=prods.length+(prods.length>1?' produits':' produit');
  const gridEl=document.getElementById('cp-products-grid');
  if(!prods.length){
    gridEl.innerHTML=`<div class="cp-empty" style="grid-column:span 2"><p>Aucun produit dans cette collection pour l'instant.</p></div>`;
  }else{
    gridEl.innerHTML=prods.map(p=>{
      const badgeHtml=p.badge?`<span class="cp-product-badge ${p.badge==='Nouveau'?'new':'hot'}">${p.badge}</span>`:'';
      const outHtml=!p.inStock?`<div class="cp-out-overlay">Épuisé</div>`:'';
      const imgHtml=p.img?`<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">`:'';
      const addBtn=p.inStock?`<button class="cp-btn-add" onclick="addToCart(${p.id});showToast('${p.name} ajouté au panier')" title="Ajouter au panier">+</button>`:'';
      return `<div class="cp-product-card">
        <div class="cp-product-img">${imgHtml}${badgeHtml}${outHtml}</div>
        <div class="cp-product-info">
          <div class="cp-product-name">${p.name}</div>
          <div class="cp-product-fulldesc">${p.fullDesc||p.desc}</div>
          ${p.usage?`<div class="cp-product-usage"><strong>Mode d'emploi</strong>${p.usage}</div>`:''}
          <div class="cp-product-footer">
            <div class="cp-product-price">${p.price.toFixed(2).replace('.',',')} €</div>
            <div class="cp-product-actions">
              <button class="cp-btn-wa" onclick="orderWhatsApp(${p.id})" title="Commander via WhatsApp">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.535 5.856L0 24l6.335-1.517A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-4.992-1.364l-.357-.213-3.758.901.952-3.666-.234-.376A9.818 9.818 0 012.182 12C2.182 6.573 6.573 2.182 12 2.182c5.426 0 9.818 4.391 9.818 9.818 0 5.426-4.392 9.818-9.818 9.818z"/></svg>
              </button>
              ${addBtn}
            </div>
          </div>
        </div>
      </div>`;
    }).join('');
  }
  document.getElementById('coll-panel-overlay').classList.add('open');
  document.getElementById('coll-panel').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeCollPanel(){
  document.getElementById('coll-panel-overlay').classList.remove('open');
  document.getElementById('coll-panel').classList.remove('open');
  document.body.style.overflow='';
}

function collPanelClickOutside(e){
  if(e.target===document.getElementById('coll-panel-overlay'))closeCollPanel();
}

document.querySelectorAll('.modal-overlay').forEach(o=>{o.addEventListener('click',e=>{if(e.target===o)closeModal(o.id)})});
initStore();