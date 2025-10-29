document.addEventListener('DOMContentLoaded',()=>{
    const form=document.getElementById('pledgeForm');
    const cta=document.getElementById('ctaTake');
    const downloadBtn=document.getElementById('downloadCert');
    const anotherBtn=document.getElementById('another');
    const certNameEl=document.getElementById('certNameDisplay');
    const certRatingEl=document.getElementById('certRatingDisplay');
    const certDateEl=document.getElementById('certDate');
    const wallBody=document.getElementById('wallBody');
    const pledgeCountEl=document.getElementById('pledgeCount');
    const studentsCountEl=document.getElementById('studentsCount');
    const professionalsCountEl=document.getElementById('professionalsCount');
  
    let pledges=[]; 
    let pledgeId=1;
  
    cta.addEventListener('click',()=>document.getElementById('name').scrollIntoView({behavior:'smooth'}));
  
    form.addEventListener('submit',ev=>{
      ev.preventDefault();
      const name=document.getElementById('name').value.trim();
      const email=document.getElementById('email').value.trim();
      const mobile=document.getElementById('mobile').value.trim();
      const state=document.getElementById('state').value.trim()||'N/A';
      const profile=document.getElementById('profile').value;
      const checked=Array.from(document.querySelectorAll('#commitments input:checked')).map(i=>i.value);
      if(!name||!email||!mobile){alert('Please fill required fields.');return;}
      const now=new Date();
      const pledge={id:pledgeId++,name,date:now.toLocaleDateString(),state,profile,commits:checked};
      pledges.unshift(pledge);
      renderWall();
      updateKPIs();
      certNameEl.textContent=name;
      certRatingEl.textContent='❤️'.repeat(Math.max(1,checked.length));
      certDateEl.textContent=now.toLocaleString();
      downloadBtn.disabled=false;
      form.querySelector('.submit-btn').textContent='Pledged ✓';
      form.querySelector('.submit-btn').disabled=true;
    });
  
    function renderWall(){
      wallBody.innerHTML='';
      pledges.forEach(p=>{
        wallBody.innerHTML+=`<tr>
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td>${p.date}</td>
          <td>${p.state}</td>
          <td>${p.profile}</td>
          <td>${'⭐'.repeat(Math.max(1,p.commits.length))}</td>
        </tr>`;
      });
    }
  
    function updateKPIs(){
      pledgeCountEl.textContent=pledges.length;
      studentsCountEl.textContent=pledges.filter(x=>x.profile==='Student').length;
      professionalsCountEl.textContent=pledges.filter(x=>x.profile==='Working Professional').length;
    }
  

    downloadBtn.addEventListener('click',async()=>{
      const node=document.getElementById('certificatePreview');
      downloadBtn.textContent='Preparing...';
      try{
        const canvas=await html2canvas(node,{scale:2,backgroundColor:'#fff'});
        const link=document.createElement('a');
        link.download='Climate_Pledge_Certificate.png';
        link.href=canvas.toDataURL('image/png');
        link.click();
      }catch(e){alert('Error downloading certificate');}
      downloadBtn.textContent='Download Certificate';
    });
  
    anotherBtn.addEventListener('click',()=>{
      form.reset();
      form.querySelector('.submit-btn').disabled=false;
      form.querySelector('.submit-btn').textContent='Submit Pledge';
    });
  });
  