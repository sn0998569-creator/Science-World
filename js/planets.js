window.PlanetExplorer = (() => {
const data={
Mercury:["☿","Mercury","The smallest planet and the closest to the Sun. Its surface is heavily cratered and it has almost no atmosphere to retain heat.","57.9 million km","88 Earth days"],
Venus:["♀","Venus","Venus has a thick carbon-dioxide atmosphere and clouds of sulfuric acid. Its powerful greenhouse effect makes it the hottest planet.","108.2 million km","225 Earth days"],
Earth:["🌍","Earth","Our home planet is the only world known to support life. Its liquid-water oceans cover most of the surface.","149.6 million km","365.25 Earth days"],
Mars:["🔴","Mars","Mars is a cold desert world with giant volcanoes, deep canyons and evidence that liquid water once flowed on its surface.","227.9 million km","687 Earth days"],
Jupiter:["🟠","Jupiter","The largest planet is a gas giant with powerful storms, including the long-lived Great Red Spot, and a large family of moons.","778.6 million km","11.86 Earth years"],
Saturn:["🪐","Saturn","Saturn is famous for its spectacular rings, made mostly of countless pieces of ice and rock. It is a gas giant.","1.43 billion km","29.4 Earth years"],
Uranus:["🔵","Uranus","An ice giant that rotates on its side, likely due to a major collision early in its history. Its atmosphere contains methane.","2.87 billion km","84 Earth years"],
Neptune:["🔷","Neptune","The most distant recognised planet is a cold, dark-blue ice giant with extremely fast winds and a faint ring system.","4.50 billion km","165 Earth years"]
};
function select(name){const d=data[name];if(!d)return;document.getElementById("planetInfo").innerHTML=`<span class="eyebrow">PLANET PROFILE</span><div class="planet-big">${d[0]}</div><h3>${d[1]}</h3><p>${d[2]}</p><div class="planet-fact"><span>AVERAGE DISTANCE FROM SUN</span><b>${d[3]}</b></div><div class="planet-fact"><span>ONE ORBIT</span><b>${d[4]}</b></div>`;document.querySelectorAll(".planet").forEach(b=>b.classList.toggle("selected",b.dataset.planet===name))}
function init(){document.querySelectorAll(".planet").forEach(b=>b.addEventListener("click",()=>select(b.dataset.planet)));select("Earth")}
return {init};
})();