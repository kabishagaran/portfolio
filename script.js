const header=document.querySelector("#header");
const menuToggle=document.querySelector(".menu-toggle");
const navMenu=document.querySelector("#nav-menu");
const navLinks=document.querySelectorAll(".nav-link");
const backToTop=document.querySelector("#back-to-top");
const form=document.querySelector("#contact-form");
const formStatus=document.querySelector("#form-status");
const cvButton=document.querySelector("#download-cv");

menuToggle.addEventListener("click",()=>{
  const isOpen=navMenu.classList.toggle("open");
  menuToggle.classList.toggle("active",isOpen);
  menuToggle.setAttribute("aria-expanded",String(isOpen));
  menuToggle.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");
  document.body.classList.toggle("menu-open",isOpen);
});
navLinks.forEach(link=>link.addEventListener("click",()=>{
  navMenu.classList.remove("open");menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open");
}));

const sections=document.querySelectorAll("main section[id]");
function handleScroll(){
  const position=window.scrollY;
  header.classList.toggle("scrolled",position>20);
  backToTop.classList.toggle("visible",position>500);
  let current="home";
  sections.forEach(section=>{if(position>=section.offsetTop-140)current=section.id});
  navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`));
}
window.addEventListener("scroll",handleScroll,{passive:true});handleScroll();
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(element=>revealObserver.observe(element));

const skillObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.querySelectorAll(".skill").forEach((skill,index)=>{
      skill.style.setProperty("--level",`${skill.dataset.level}%`);
      setTimeout(()=>skill.classList.add("visible"),index*90);
    });
    observer.unobserve(entry.target);
  });
},{threshold:.25});
const skillsGrid=document.querySelector(".skills-grid");
if(skillsGrid)skillObserver.observe(skillsGrid);

form.addEventListener("submit",event=>{
  event.preventDefault();
  formStatus.textContent="";formStatus.className="form-status";
  const fields=[...form.querySelectorAll("[required]")];
  let valid=true;
  fields.forEach(field=>{
    const fieldValid=field.checkValidity();
    field.classList.toggle("invalid",!fieldValid);
    if(!fieldValid)valid=false;
  });
  if(!valid){
    formStatus.textContent="Please complete all fields with a valid email address.";
    formStatus.classList.add("error");return;
  }
  formStatus.textContent="Message ready! Connect this form to your preferred email service.";
  formStatus.classList.add("success");form.reset();
});
form.querySelectorAll("input,textarea").forEach(field=>field.addEventListener("input",()=>field.classList.remove("invalid")));

cvButton.addEventListener("click",event=>{
  fetch(cvButton.href,{method:"HEAD"}).then(response=>{
    if(!response.ok){event.preventDefault();alert("Add your CV as Kabishagaran-CV.pdf in the project folder to enable this download.");}
  }).catch(()=>{
    event.preventDefault();alert("Add your CV as Kabishagaran-CV.pdf in the project folder to enable this download.");
  });
});
document.getElementById("year").textContent=new Date().getFullYear();
