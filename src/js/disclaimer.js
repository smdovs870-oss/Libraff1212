
window.addEventListener("load", () => {
    // popup container
    const popup = document.createElement("div");
    popup.id = "disclaimerPopup";
    popup.style.position = "fixed";
    popup.style.top = "0";
    popup.style.left = "0";
    popup.style.width = "100%";
    popup.style.height = "100%";
    popup.style.background = "radial-gradient(circle at center, rgba(20,20,20,0.95) 0%, rgba(0,0,0,0.98) 100%)";
    popup.style.display = "flex";
    popup.style.flexDirection = "column";
    popup.style.justifyContent = "center";
    popup.style.alignItems = "center";
    popup.style.textAlign = "center";
    popup.style.zIndex = "9999";
    popup.style.fontFamily = "'Georgia', serif";
    popup.style.color = "#fff";
    popup.style.padding = "30px";
    popup.style.animation = "fadeIn 1s ease forwards";

    // popup content
    popup.innerHTML = `
    <h1 style="
      font-size:3.5em; 
      margin-bottom:20px; 
      letter-spacing: 5px; 
      color:#ff4444; 
      text-shadow: 2px 2px 8px black;
    ">DIQQƏT!</h1>
    <p style="
      font-size:1.6em; 
      max-width:700px; 
      margin-bottom:15px; 
      line-height:1.6; 
      text-shadow: 1px 1px 4px black;
    ">
      Bu sayt real Librаff saytı deyil. Mən sadəcə təhsil və öyrənmə məqsədilə yazmışam. Ona görə də mən bu sayt üçün bütün məsuliyyətlərdən boyun qaçırıram.
    </p>
    <p style="
      font-size:1.3em; 
      max-width:700px; 
      margin-bottom:30px; 
      line-height:1.5; 
      font-style:italic; 
      text-shadow: 1px 1px 3px black;
    ">
      Sən artıq xəbərdarsan ona görə də məni tutmağa çalışmayın.
    </p>
    <p>Bu sayt hələ hazırlanma mərhələsindədir</p>
    <button id="acceptBtn" style="
      padding:20px 50px;
      font-size:20px;
      font-weight:bold;
      cursor:pointer;
      background:#222222;
      color:#ffffff;
      border:none;
      border-radius:12px;
      text-transform:uppercase;
      letter-spacing:2px;
      box-shadow: 0 0 15px #ff4444;
      transition: all 0.3s ease-in-out;
    ">Mən Oxudum və Hazıram</button>
  `;

    document.body.appendChild(popup);

    // button effects
    const btn = document.getElementById("acceptBtn");
    btn.addEventListener("mouseover", () => {
        btn.style.transform = "scale(1.2) rotate(3deg)";
        btn.style.background = "#555555";
        btn.style.boxShadow = "0 0 25px #ff4444";
    });
    btn.addEventListener("mouseout", () => {
        btn.style.transform = "scale(1) rotate(0deg)";
        btn.style.background = "#222222";
        btn.style.boxShadow = "0 0 15px #ff4444";
    });

    btn.addEventListener("click", () => {
        popup.remove();
    });


    const style = document.createElement('style');
    style.innerHTML = `
    @keyframes fadeIn {
      0% {opacity:0; transform: scale(0.95);}
      100% {opacity:1; transform: scale(1);}
    }
  `;
    document.head.appendChild(style);
});
