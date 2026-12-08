const premiumSaveBtn=document.querySelector("#premiumSaveBtn");
const status=document.querySelector("#status");
const basicSave=document.querySelector("#saveBasic");
const shareButtons=[document.querySelector("#shareBasic"),document.querySelector("#premiumShareBtn")];

function setSaveState(button,labelSelector){
  const isSaved=button.classList.toggle("is-saved");
  button.setAttribute("aria-pressed",String(isSaved));
  const label=button.querySelector(labelSelector);
  if(label)label.textContent=isSaved?"Saved":"Save";
  status.textContent=isSaved?"Item saved.":"Item removed from saved items.";
}
premiumSaveBtn.addEventListener("click",()=>setSaveState(premiumSaveBtn,".premium-label"));
basicSave.addEventListener("click",()=>{
  const isSaved=basicSave.getAttribute("aria-pressed")!=="true";
  basicSave.setAttribute("aria-pressed",String(isSaved));
  basicSave.querySelector("span").textContent=isSaved?"Saved":"Save";
  status.textContent=isSaved?"Item saved.":"Item removed from saved items.";
});
async function sharePage(){
  const shareData={title:"Save / Share Button UI",text:"Check out this Save / Share button design.",url:location.href};
  try{
    if(navigator.share){await navigator.share(shareData);status.textContent="Share sheet opened.";}
    else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareData.url);status.textContent="Page link copied to clipboard.";}
    else{status.textContent="Sharing is not supported in this browser.";}
  }catch(error){
    if(error.name!=="AbortError")status.textContent="Unable to share from this browser.";
  }
}
shareButtons.forEach(button=>button.addEventListener("click",sharePage));
