/* paintings, one to a page, below the temple's own photographs; never of this temple, and always marked as paintings */
(()=>{
const P={darshan:['దర్శనం','Darshan','తెరిచిన ద్వారాల నుండి వెలుగు','Light from open temple doors'],
tambura:['భక్తి సంగీతం','Music as prayer','మండపంలో తంబురా, తాళాలు, దీపం','A tambura, cymbals and a lamp in a temple hall'],
sankalpam:['సంకల్పం','Sankalpam','దోసిలిలో పద్మ సమర్పణ','A lotus offered in two cupped hands'],
amma:['అమ్మవారి సన్నిధి','Before Amma','దీపం, కుంకుమ, పద్మం, అందెలు','A lamp, kumkuma, a lotus and anklets'],
chariot:['రథోత్సవం','A chariot festival','అలంకరించిన తేరు వీధిలో సాగుతుంది','A decorated chariot moves through a temple street'],
shiva:['కైలాసంపై శివపార్వతులు','Shiva and Parvati on Kailasa','సంధ్యవేళ శివుని నాట్యం','Shiva dances at dusk']};
const SEVA={'music-arts-seva':'tambura','shyamala-navaratri-special':'amma','sharan-navaratri':'amma','devi-navaratri-deeksha':'amma','shyamala-deeksha':'amma','maha-shivaratri-special':'shiva','maha-shivaratri-vratham':'shiva','masa-shivaratri':'shiva','pradosha':'shiva','ekadashi-pradosham-archana':'shiva'};
window.PAINT=(a,b)=>{const main=document.querySelector('main'),k=a==='visit'?'darshan':a==='festivals'?'chariot':a==='sevas'&&!b?'sankalpam':a==='seva'||a==='sankalpam'?SEVA[b]:'';
 if(!k||!main||main.querySelector('.paint'))return;const x=P[k];
 const h=`<section class="section paint"><figure><img src="img/paint-${k}.webp" width="720" height="960" loading="lazy" decoding="async" alt="${x[3]} (painting). ${x[2]} (చిత్రం)"><figcaption><b><span class="te">${x[0]}</span><span class="en">${x[1]}</span></b><span><span class="te">${x[2]}</span><span class="en">${x[3]}</span></span><small><span class="te">చిత్రం (AI)</span><span class="en">Painting (AI)</span></small></figcaption></figure></section>`;
 const c=main.querySelector(':scope>.contact');c?c.insertAdjacentHTML('beforebegin',h):main.insertAdjacentHTML('beforeend',h)}})();
