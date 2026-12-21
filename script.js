"use strict";
var $ = function(s, c){ return (c||document).querySelector(s); };
var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
var BRL = new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
var BRL2 = new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
var NUM = new Intl.NumberFormat("pt-BR");
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function initials(name){ return name.split(" ").filter(Boolean).slice(0,2).map(function(w){return w[0];}).join("").toUpperCase(); }
var AVATAR_GRADS = ["linear-gradient(135deg,#2563eb,#06b6d4)","linear-gradient(135deg,#0891b2,#14b8a6)","linear-gradient(135deg,#0ea5e9,#6366f1)","linear-gradient(135deg,#14b8a6,#84cc16)","linear-gradient(135deg,#f59e0b,#f43f5e)","linear-gradient(135deg,#06b6d4,#3b82f6)"];
function avatarHTML(name, i){ return '<div class="avatar" style="background:'+AVATAR_GRADS[i%AVATAR_GRADS.length]+'">'+initials(name)+"</div>"; }

/* ---------------- dados de exemplo ---------------- */
var METRICS = [
  {label:"Receita (30 dias)", value:284750, format:"brl", delta:"+18,2%", up:true, note:"vs. mês anterior", icon:"i-money", color:"#2563eb", bg:"rgba(37,99,235,.13)", spark:[42,48,45,56,61,58,70,78,84,92]},
  {label:"Pedidos", value:1248, format:"num", delta:"+12,4%", up:true, note:"vs. mês anterior", icon:"i-cart", color:"#0891b2", bg:"rgba(8,145,178,.13)", spark:[30,36,34,42,47,45,54,58,63,70]},
  {label:"Clientes ativos", value:8642, format:"num", delta:"+8,1%", up:true, note:"últimos 30 dias", icon:"i-users", color:"#0d9488", bg:"rgba(13,148,136,.13)", spark:[55,58,57,62,66,65,71,74,78,82]},
  {label:"Ticket médio", value:228, format:"brl", delta:"-2,3%", up:false, note:"vs. mês anterior", icon:"i-target", color:"#d97706", bg:"rgba(217,119,6,.14)", spark:[80,78,82,76,74,77,72,70,71,68]}
];

var SERIES = {
  "7d":  {caption:"Últimos 7 dias", labels:["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"], values:[18200,21400,19800,25600,28900,32400,30100]},
  "30d": {caption:"Últimos 30 dias (a cada 3 dias)", labels:["21 nov","24 nov","27 nov","30 nov","3 dez","6 dez","9 dez","12 dez","15 dez","18 dez"], values:[24100,25800,24900,27300,28900,30100,28400,31200,32450,31600]},
  "12m": {caption:"Últimos 12 meses", labels:["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"], values:[142000,138500,156200,149800,168400,175900,182300,196700,210400,228900,251600,284750]}
};

var CATEGORIES = [
  {name:"Eletrônicos", pct:38, color:"#2563eb"},
  {name:"Moda", pct:27, color:"#06b6d4"},
  {name:"Casa", pct:20, color:"#14b8a6"},
  {name:"Beleza", pct:15, color:"#38bdf8"}
];

var WEEK = [
  {day:"Seg", orders:34},{day:"Ter", orders:38},{day:"Qua", orders:36},
  {day:"Qui", orders:43},{day:"Sex", orders:52},{day:"Sáb", orders:58},{day:"Dom", orders:30}
];
var MONTHS = [
  {day:"Mai", orders:168},{day:"Jun", orders:176},{day:"Jul", orders:182},{day:"Ago", orders:197},
  {day:"Set", orders:210},{day:"Out", orders:229},{day:"Nov", orders:252},{day:"Dez", orders:285}
];

var PRODUCTS = [
  {name:"Fone Bluetooth Pro", cat:"Eletrônicos", price:349.9, stock:128, sold:158, icon:"i-head", grad:"linear-gradient(135deg,#2563eb,#06b6d4)"},
  {name:"Smartwatch Fit X2", cat:"Eletrônicos", price:599.9, stock:86, sold:105, icon:"i-watch", grad:"linear-gradient(135deg,#0891b2,#14b8a6)"},
  {name:"Tênis Runner Air", cat:"Moda", price:429.9, stock:54, sold:121, icon:"i-shoe", grad:"linear-gradient(135deg,#0ea5e9,#6366f1)"},
  {name:"Camiseta Premium", cat:"Moda", price:89.9, stock:340, sold:228, icon:"i-shirt", grad:"linear-gradient(135deg,#14b8a6,#84cc16)"},
  {name:"Luminária LED Touch", cat:"Casa", price:159.9, stock:8, sold:82, icon:"i-lamp", grad:"linear-gradient(135deg,#f59e0b,#f97316)"},
  {name:"Smartphone Galaxy A55", cat:"Eletrônicos", price:1899, stock:37, sold:15, icon:"i-phone", grad:"linear-gradient(135deg,#1d4ed8,#0ea5e9)"},
  {name:"Kit Skincare Vitamina C", cat:"Beleza", price:129.9, stock:212, sold:131, icon:"i-spark", grad:"linear-gradient(135deg,#ec4899,#f43f5e)"},
  {name:"Mochila Urban Tech", cat:"Moda", price:279.9, stock:73, sold:61, icon:"i-bag", grad:"linear-gradient(135deg,#0f766e,#06b6d4)"}
];

var STATUS_LABEL = {pago:"Pago", enviado:"Enviado", pendente:"Pendente", cancelado:"Cancelado"};
var ORDERS = [
  {id:"#10482", client:"Maria Clara Souza", product:"Fone Bluetooth Pro", date:"20 dez 2026", value:349.9, status:"pago", pay:"Pix"},
  {id:"#10481", client:"Carlos Eduardo Lima", product:"Smartwatch Fit X2", date:"20 dez 2026", value:599.9, status:"enviado", pay:"Cartão"},
  {id:"#10480", client:"Ana Beatriz Rocha", product:"Tênis Runner Air", date:"19 dez 2026", value:429.9, status:"pendente", pay:"Boleto"},
  {id:"#10479", client:"Rafael Martins", product:"Smartphone Galaxy A55", date:"19 dez 2026", value:1899, status:"pago", pay:"Cartão"},
  {id:"#10478", client:"Juliana Ferreira", product:"Kit Skincare Vitamina C", date:"18 dez 2026", value:129.9, status:"enviado", pay:"Pix"},
  {id:"#10477", client:"Pedro Henrique Alves", product:"Luminária LED Touch", date:"18 dez 2026", value:159.9, status:"cancelado", pay:"Pix"},
  {id:"#10476", client:"Fernanda Oliveira", product:"Mochila Urban Tech", date:"17 dez 2026", value:279.9, status:"pago", pay:"Cartão"},
  {id:"#10475", client:"Lucas Gabriel Santos", product:"Camiseta Premium (x2)", date:"17 dez 2026", value:179.8, status:"pendente", pay:"Pix"},
  {id:"#10474", client:"Camila Duarte", product:"Fone Bluetooth Pro", date:"16 dez 2026", value:349.9, status:"enviado", pay:"Cartão"},
  {id:"#10473", client:"Bruno Carvalho", product:"Smartwatch Fit X2", date:"16 dez 2026", value:599.9, status:"pago", pay:"Pix"}
];

var CLIENTS = [
  {name:"Maria Clara Souza", email:"maria.clara@email.com", city:"Ponta Grossa — PR", orders:24, spent:6840, tier:"vip"},
  {name:"Carlos Eduardo Lima", email:"carlos.lima@email.com", city:"Curitiba — PR", orders:19, spent:5920, tier:"vip"},
  {name:"Ana Beatriz Rocha", email:"ana.rocha@email.com", city:"São Paulo — SP", orders:12, spent:3415, tier:"ativo"},
  {name:"Rafael Martins", email:"rafael.m@email.com", city:"Ponta Grossa — PR", orders:9, spent:2980, tier:"ativo"},
  {name:"Juliana Ferreira", email:"ju.ferreira@email.com", city:"Londrina — PR", orders:7, spent:1875, tier:"ativo"},
  {name:"Pedro Henrique Alves", email:"pedro.alves@email.com", city:"Maringá — PR", orders:2, spent:339.8, tier:"novo"},
  {name:"Fernanda Oliveira", email:"fer.oliveira@email.com", city:"Curitiba — PR", orders:15, spent:4210, tier:"vip"},
  {name:"Lucas Gabriel Santos", email:"lucas.gabriel@email.com", city:"Ponta Grossa — PR", orders:1, spent:179.8, tier:"novo"}
];
var TIER_LABEL = {vip:"VIP", ativo:"Ativo", novo:"Novo"};

var NOTIFS = [
  {icon:"i-cart", color:"#2563eb", bg:"rgba(37,99,235,.13)", text:"<b>Novo pedido #10482</b> — Maria Clara Souza comprou um Fone Bluetooth Pro.", time:"há 12 minutos"},
  {icon:"i-alert", color:"#d97706", bg:"rgba(217,119,6,.15)", text:"<b>Estoque baixo:</b> Luminária LED Touch com apenas 8 unidades.", time:"há 1 hora"},
  {icon:"i-money", color:"#059669", bg:"rgba(5,150,105,.14)", text:"<b>Pagamento confirmado</b> de R$ 1.899,00 via cartão (pedido #10479).", time:"há 3 horas"},
  {icon:"i-users", color:"#0891b2", bg:"rgba(8,145,178,.13)", text:"<b>128 novos clientes</b> se cadastraram nesta semana.", time:"ontem"}
];

/* ---------------- toast ---------------- */
var toastTimer;
function toast(msg){
  $("#toastText").textContent = msg;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ $("#toast").classList.remove("show"); }, 3200);
}

/* ---------------- navegação ---------------- */
var PAGE_INFO = {
  visao:["Visão geral","Acompanhe o desempenho da sua loja em tempo real."],
  vendas:["Vendas","Receita, transações e formas de pagamento."],
  produtos:["Produtos","Gerencie o catálogo e o estoque da loja."],
  clientes:["Clientes","Sua base de clientes e quanto cada um já gastou."],
  pedidos:["Pedidos","Acompanhe e atualize o status de cada pedido."],
  config:["Configurações","Dados da loja, preferências e aparência do painel."]
};
function goTo(view){
  $$(".view").forEach(function(v){ v.classList.toggle("active", v.id === "view-"+view); });
  $$(".nav-item").forEach(function(n){ n.classList.toggle("active", n.dataset.view === view); });
  $("#pageTitle").textContent = PAGE_INFO[view][0];
  $("#pageSub").textContent = PAGE_INFO[view][1];
  document.body.classList.remove("menu-open");
  window.scrollTo({top:0, behavior:"smooth"});
  if(view === "visao"){ animateBars("#weekBars"); animateProgress(); }
  if(view === "vendas"){ animateBars("#monthBars"); }
}
$$(".nav-item").forEach(function(n){ n.addEventListener("click", function(){ goTo(n.dataset.view); }); });
document.addEventListener("click", function(e){
  var g = e.target.closest("[data-goto]");
  if(g) goTo(g.dataset.goto);
});
$("#menuBtn").addEventListener("click", function(){ document.body.classList.add("menu-open"); });
$("#overlay").addEventListener("click", function(){ document.body.classList.remove("menu-open"); });

/* ---------------- tema ---------------- */
function setTheme(dark){
  document.body.classList.toggle("dark", dark);
  $("#themeBtn").innerHTML = '<svg><use href="#i-'+(dark?"sun":"moon")+'"/></svg>';
  $("#darkSwitch").classList.toggle("on", dark);
}
$("#themeBtn").addEventListener("click", function(){
  var dark = !document.body.classList.contains("dark");
  setTheme(dark);
  toast(dark ? "Modo escuro ativado 🌙" : "Modo claro ativado ☀️");
});
$("#darkSwitch").addEventListener("click", function(){
  setTheme(!document.body.classList.contains("dark"));
});

/* ---------------- métricas + contagem animada ---------------- */
function sparkSVG(data, color){
  var w=220,h=44,max=Math.max.apply(null,data),min=Math.min.apply(null,data);
  var pts = data.map(function(v,i){
    var x = (i/(data.length-1))*(w-6)+3;
    var y = h-4-((v-min)/(max-min||1))*(h-12);
    return [x,y];
  });
  var line = pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1);}).join(" ");
  var area = "M"+pts[0][0]+","+h+" L"+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1);}).join(" L")+" L"+pts[pts.length-1][0]+","+h+" Z";
  return '<svg class="spark" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true">'+
    '<path d="'+area+'" fill="'+color+'"/><polyline points="'+line+'" stroke="'+color+'"/></svg>';
}
$("#metrics").innerHTML = METRICS.map(function(m,i){
  return '<div class="card metric hoverable">'+
    '<div class="metric-top"><span class="metric-label">'+m.label+'</span>'+
    '<span class="metric-ico" style="background:'+m.bg+';color:'+m.color+'"><svg><use href="#'+m.icon+'"/></svg></span></div>'+
    '<div class="metric-value" data-count="'+m.value+'" data-format="'+m.format+'">0</div>'+
    '<span class="delta '+(m.up?"up":"down")+'">'+(m.up?"▲":"▼")+" "+m.delta+'</span><span class="metric-note">'+m.note+"</span>"+
    sparkSVG(m.spark, m.color)+"</div>";
}).join("");

function animateCounters(){
  $$("[data-count]").forEach(function(el){
    var target = parseFloat(el.dataset.count), fmt = el.dataset.format, start = null, dur = 1400;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur, 1), eased = 1-Math.pow(1-p,3), val = target*eased;
      el.textContent = fmt === "brl" ? BRL.format(val) : NUM.format(Math.round(val));
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ---------------- gráfico principal ---------------- */
function smoothPath(pts){
  var d = "M"+pts[0][0].toFixed(1)+","+pts[0][1].toFixed(1);
  for(var i=0;i<pts.length-1;i++){
    var p0 = pts[Math.max(0,i-1)], p1 = pts[i], p2 = pts[i+1], p3 = pts[Math.min(pts.length-1,i+2)];
    var c1x = p1[0]+(p2[0]-p0[0])/6, c1y = p1[1]+(p2[1]-p0[1])/6;
    var c2x = p2[0]-(p3[0]-p1[0])/6, c2y = p2[1]-(p3[1]-p1[1])/6;
    d += " C"+c1x.toFixed(1)+","+c1y.toFixed(1)+" "+c2x.toFixed(1)+","+c2y.toFixed(1)+" "+p2[0].toFixed(1)+","+p2[1].toFixed(1);
  }
  return d;
}
function drawChart(period){
  var s = SERIES[period], W=760, H=320, padL=74, padR=36, padT=18, padB=38;
  var max = Math.max.apply(null,s.values)*1.15;
  var iw = W-padL-padR, ih = H-padT-padB;
  var pts = s.values.map(function(v,i){
    return [padL + (s.values.length===1?iw/2:(i/(s.values.length-1))*iw), padT + ih - (v/max)*ih];
  });
  var line = smoothPath(pts);
  var area = line + " L"+pts[pts.length-1][0].toFixed(1)+","+(padT+ih)+" L"+pts[0][0].toFixed(1)+","+(padT+ih)+" Z";
  var grid = "", ticks = 4;
  for(var t=0;t<=ticks;t++){
    var y = padT + ih - (t/ticks)*ih, val = (max*t/ticks);
    var lbl = val >= 1000 ? "R$ "+Math.round(val/1000)+" mil" : BRL.format(val);
    grid += '<line class="grid-line" x1="'+padL+'" y1="'+y+'" x2="'+(W-padR)+'" y2="'+y+'"/>'+
            '<text class="axis-txt" x="'+(padL-8)+'" y="'+(y+4)+'" text-anchor="end">'+lbl+"</text>";
  }
  var xlabels = s.labels.map(function(l,i){
    if(s.labels.length > 10 && i % 2 === 1) return "";
    var anchor = i===0 ? "start" : (i===s.labels.length-1 ? "end" : "middle");
    return '<text class="axis-txt" x="'+pts[i][0]+'" y="'+(H-12)+'" text-anchor="'+anchor+'">'+l+"</text>";
  }).join("");
  var dots = pts.map(function(p,i){
    return '<circle class="chart-dot" data-i="'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#fff" stroke="var(--accent)" stroke-width="3" style="cursor:pointer;transition:r .2s"/>';
  }).join("");
  $("#mainChart").innerHTML =
    '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Gráfico de receita: '+s.caption+'">'+
    '<defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">'+
    '<stop offset="0%" stop-color="var(--accent2)" stop-opacity=".38"/><stop offset="100%" stop-color="var(--accent2)" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">'+
    '<stop offset="0%" stop-color="var(--accent)"/><stop offset="100%" stop-color="var(--accent2)"/></linearGradient></defs>'+
    grid+
    '<path d="'+area+'" fill="url(#areaGrad)"><animate attributeName="opacity" from="0" to="1" dur=".9s" fill="freeze"/></path>'+
    '<path id="chartLine" d="'+line+'" fill="none" stroke="url(#lineGrad)" stroke-width="3.5" stroke-linecap="round"/>'+
    dots + xlabels + "</svg>";
  var path = $("#chartLine"), len = path.getTotalLength();
  path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
  path.getBoundingClientRect();
  path.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.22,.9,.3,1)";
  path.style.strokeDashoffset = "0";

  var total = s.values.reduce(function(a,b){return a+b;},0);
  $("#chartTotal").textContent = BRL.format(total);
  $("#chartCaption").textContent = s.caption + " · passe o mouse ou toque nos pontos";

  var tip = $("#chartTip"), wrap = $(".chart-wrap");
  $$(".chart-dot").forEach(function(dot){
    function show(){
      var i = +dot.dataset.i, rect = wrap.getBoundingClientRect(), svg = $("#mainChart svg").getBoundingClientRect();
      tip.innerHTML = BRL.format(s.values[i]) + "<small>" + s.labels[i] + "</small>";
      tip.style.left = ((pts[i][0]/W)*svg.width + (svg.left-rect.left)) + "px";
      tip.style.top = ((pts[i][1]/H)*svg.height + (svg.top-rect.top)) + "px";
      tip.classList.add("show");
      dot.setAttribute("r","7.5");
    }
    function hide(){ tip.classList.remove("show"); dot.setAttribute("r","5"); }
    dot.addEventListener("mouseenter", show);
    dot.addEventListener("mouseleave", hide);
    dot.addEventListener("click", show);
  });
}
$("#periodSeg").addEventListener("click", function(e){
  var btn = e.target.closest("button[data-period]");
  if(!btn) return;
  $$("#periodSeg button").forEach(function(b){ b.classList.toggle("active", b===btn); });
  drawChart(btn.dataset.period);
});

/* ---------------- rosca ---------------- */
(function donut(){
  var r=76, c=2*Math.PI*r, offset=0, html="";
  CATEGORIES.forEach(function(cat){
    var seg = (cat.pct/100)*c;
    html += '<circle cx="95" cy="95" r="'+r+'" fill="none" stroke="'+cat.color+'" stroke-width="26" '+
      'stroke-dasharray="'+Math.max(seg-3,0)+' '+(c-seg+3)+'" stroke-dashoffset="'+(-offset)+'" stroke-linecap="round">'+
      '<animate attributeName="stroke-dasharray" from="0 '+c+'" to="'+Math.max(seg-3,0)+' '+(c-seg+3)+'" dur="1.1s" fill="freeze"/></circle>';
    offset += seg;
  });
  $("#donutSvg").innerHTML = '<circle cx="95" cy="95" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="26"/>'+html;
  $("#donutLegend").innerHTML = CATEGORIES.map(function(cat){
    return '<li><span class="swatch" style="background:'+cat.color+'"></span>'+cat.name+"<b>"+cat.pct+"%</b></li>";
  }).join("");
})();

/* ---------------- barras ---------------- */
function renderBars(el, data, suffix){
  var max = Math.max.apply(null, data.map(function(d){return d.orders;}));
  el.innerHTML = data.map(function(d){
    var pct = Math.round((d.orders/max)*100);
    return '<div class="bar-col"><span class="bar-val">'+d.orders+suffix+'</span>'+
      '<div class="bar-track"><div class="bar-fill'+(d.orders===max?" best":"")+'" data-h="'+pct+'"></div></div>'+
      '<span class="bar-day">'+d.day+"</span></div>";
  }).join("");
}
function animateBars(sel){
  $$(sel+" .bar-fill").forEach(function(b,i){
    b.style.height = "0";
    setTimeout(function(){ b.style.height = b.dataset.h+"%"; }, 60*i+40);
  });
}
renderBars($("#weekBars"), WEEK, "");
renderBars($("#monthBars"), MONTHS, " mil");

/* ---------------- top produtos ---------------- */
function renderTopProducts(){
  var top = PRODUCTS.slice().sort(function(a,b){return b.sold-a.sold;}).slice(0,4);
  var max = top[0].sold;
  $("#topProducts").innerHTML = top.map(function(p){
    var pct = Math.round((p.sold/max)*100);
    return '<div class="rank-item"><div class="rank-thumb" style="background:'+p.grad+'"><svg><use href="#'+p.icon+'"/></svg></div>'+
      '<div class="r-main"><b>'+esc(p.name)+'</b><small>'+NUM.format(p.sold)+' vendidos · '+BRL2.format(p.price)+'</small>'+
      '<div class="progress"><i data-w="'+pct+'"></i></div></div>'+
      '<span class="rank-pct">'+pct+'%</span></div>';
  }).join("");
}
function animateProgress(){
  $$(".progress i").forEach(function(bar,i){
    bar.style.width = "0";
    setTimeout(function(){ bar.style.width = bar.dataset.w+"%"; }, 90*i+60);
  });
}
renderTopProducts();

/* ---------------- tabelas / pedidos ---------------- */
function orderRow(o, i, withAction){
  var action = "";
  if(withAction){
    if(o.status === "pendente") action = '<td data-label="Ação"><button class="mini-btn" data-advance="'+o.id+'">Confirmar pagamento</button></td>';
    else if(o.status === "pago") action = '<td data-label="Ação"><button class="mini-btn" data-advance="'+o.id+'">Enviar pedido</button></td>';
    else if(o.status === "enviado") action = '<td data-label="Ação"><button class="mini-btn" disabled>Concluído ✓</button></td>';
    else action = '<td data-label="Ação"><button class="mini-btn" disabled>—</button></td>';
  }
  return "<tr>"+
    '<td class="cell-main"><div class="cell-user">'+avatarHTML(o.client,i)+"<div>"+esc(o.client)+"<small>"+o.id+"</small></div></div></td>"+
    '<td data-label="Produto">'+esc(o.product)+"</td>"+
    '<td data-label="Data" class="muted">'+o.date+"</td>"+
    '<td data-label="Valor" class="money">'+BRL2.format(o.value)+"</td>"+
    '<td data-label="Status"><span class="pill '+o.status+'">'+STATUS_LABEL[o.status]+"</span></td>"+
    action+"</tr>";
}
function renderRecent(){ $("#recentOrders").innerHTML = ORDERS.slice(0,5).map(function(o,i){return orderRow(o,i,false);}).join(""); }

var orderFilter = "todos";
function renderOrders(){
  var q = $("#orderSearch").value.trim().toLowerCase();
  var list = ORDERS.filter(function(o){
    return (orderFilter==="todos" || o.status===orderFilter) &&
      (!q || o.client.toLowerCase().indexOf(q)>-1 || o.id.toLowerCase().indexOf(q)>-1 || o.product.toLowerCase().indexOf(q)>-1);
  });
  $("#orderTable").innerHTML = list.map(function(o,i){return orderRow(o,i,true);}).join("");
  $("#orderEmpty").hidden = list.length > 0;
  var pend = ORDERS.filter(function(o){return o.status==="pendente";}).length;
  $("#badgePedidos").textContent = pend;
  $("#badgePedidos").style.display = pend ? "" : "none";
  renderOrderCards();
  renderRecent();
}
function miniCard(label, value, note, icon, color, bg){
  return '<div class="card hoverable"><div class="metric-top"><span class="metric-label">'+label+'</span>'+
    '<span class="metric-ico" style="background:'+bg+';color:'+color+'"><svg><use href="#'+icon+'"/></svg></span></div>'+
    '<div class="metric-value">'+value+'</div><span class="metric-note" style="margin:0">'+note+"</span></div>";
}
function renderOrderCards(){
  var total = ORDERS.reduce(function(a,o){return a+(o.status!=="cancelado"?o.value:0);},0);
  $("#orderCards").innerHTML =
    miniCard("Pedidos listados", NUM.format(ORDERS.length), "últimos 5 dias", "i-cart", "#2563eb", "rgba(37,99,235,.13)")+
    miniCard("Aguardando pagamento", NUM.format(ORDERS.filter(function(o){return o.status==="pendente";}).length), "precisam de atenção", "i-alert", "#d97706", "rgba(217,119,6,.15)")+
    miniCard("Valor em pedidos", BRL.format(total), "sem os cancelados", "i-money", "#059669", "rgba(5,150,105,.14)");
}
$("#orderChips").addEventListener("click", function(e){
  var chip = e.target.closest(".chip"); if(!chip) return;
  $$("#orderChips .chip").forEach(function(c){c.classList.toggle("active",c===chip);});
  orderFilter = chip.dataset.status; renderOrders();
});
$("#orderSearch").addEventListener("input", renderOrders);
$("#orderTable").addEventListener("click", function(e){
  var btn = e.target.closest("[data-advance]"); if(!btn) return;
  var order = ORDERS.filter(function(o){return o.id===btn.dataset.advance;})[0];
  if(!order) return;
  if(order.status === "pendente"){ order.status = "pago"; toast("Pagamento do pedido "+order.id+" confirmado 💰"); }
  else if(order.status === "pago"){ order.status = "enviado"; toast("Pedido "+order.id+" enviado para o cliente 📦"); }
  renderOrders(); renderSales();
});

/* ---------------- vendas ---------------- */
var payFilter = "todos";
function renderSales(){
  var q = $("#salesSearch").value.trim().toLowerCase();
  var list = ORDERS.filter(function(o){
    return (payFilter==="todos" || o.pay===payFilter) && (!q || o.client.toLowerCase().indexOf(q)>-1);
  });
  $("#salesTable").innerHTML = list.map(function(o,i){
    return "<tr>"+'<td class="cell-main"><div class="cell-user">'+avatarHTML(o.client,i)+"<div>"+esc(o.client)+"<small>"+o.id+"</small></div></div></td>"+
      '<td data-label="Pagamento"><span class="pill enviado">'+o.pay+"</span></td>"+
      '<td data-label="Data" class="muted">'+o.date+"</td>"+
      '<td data-label="Valor" class="money">'+BRL2.format(o.value)+"</td>"+
      '<td data-label="Status"><span class="pill '+o.status+'">'+STATUS_LABEL[o.status]+"</span></td></tr>";
  }).join("");
  $("#salesEmpty").hidden = list.length > 0;
}
$("#salesCards").innerHTML =
  miniCard("Receita do mês", "R$ 284.750", "▲ 18,2% vs. novembro", "i-money", "#2563eb", "rgba(37,99,235,.13)")+
  miniCard("Vendas via Pix", "58%", "forma de pagamento favorita", "i-spark", "#059669", "rgba(5,150,105,.14)")+
  miniCard("Meta de dezembro", "87%", "faltam R$ 42.250 de R$ 327 mil", "i-target", "#0891b2", "rgba(8,145,178,.13)");
$("#payChips").addEventListener("click", function(e){
  var chip = e.target.closest(".chip"); if(!chip) return;
  $$("#payChips .chip").forEach(function(c){c.classList.toggle("active",c===chip);});
  payFilter = chip.dataset.pay; renderSales();
});
$("#salesSearch").addEventListener("input", renderSales);

/* ---------------- produtos ---------------- */
var prodFilter = "todos";
function renderProducts(){
  var q = $("#prodSearch").value.trim().toLowerCase();
  var list = PRODUCTS.filter(function(p){
    return (prodFilter==="todos" || p.cat===prodFilter) && (!q || p.name.toLowerCase().indexOf(q)>-1);
  });
  $("#prodGrid").innerHTML = list.map(function(p){
    var stockPct = Math.min(100, Math.round((p.stock/340)*100));
    var low = p.stock < 10;
    return '<article class="card prod hoverable">'+
      '<div class="prod-thumb" style="background:'+p.grad+'"><span class="prod-cat">'+esc(p.cat)+'</span><svg><use href="#'+p.icon+'"/></svg></div>'+
      '<div class="prod-body"><h3>'+esc(p.name)+'</h3><div class="prod-price">'+BRL2.format(p.price)+"</div>"+
      '<div class="progress"><i data-w="'+stockPct+'" style="width:'+stockPct+'%"></i></div>'+
      '<div class="prod-meta"><span class="'+(low?"stock-low":"")+'">'+(low?"⚠ ":"")+"Estoque: "+NUM.format(p.stock)+'</span><span>'+NUM.format(p.sold)+" vendidos</span></div>"+
      "</div></article>";
  }).join("");
  $("#prodEmpty").hidden = list.length > 0;
  $("#badgeProdutos").textContent = PRODUCTS.length;
}
$("#prodChips").addEventListener("click", function(e){
  var chip = e.target.closest(".chip"); if(!chip) return;
  $$("#prodChips .chip").forEach(function(c){c.classList.toggle("active",c===chip);});
  prodFilter = chip.dataset.cat; renderProducts();
});
$("#prodSearch").addEventListener("input", renderProducts);

/* modal novo produto */
var CAT_STYLE = {
  "Eletrônicos":{icon:"i-phone", grad:"linear-gradient(135deg,#2563eb,#06b6d4)"},
  "Moda":{icon:"i-shirt", grad:"linear-gradient(135deg,#14b8a6,#84cc16)"},
  "Casa":{icon:"i-lamp", grad:"linear-gradient(135deg,#f59e0b,#f97316)"},
  "Beleza":{icon:"i-spark", grad:"linear-gradient(135deg,#ec4899,#f43f5e)"}
};
$("#addProductBtn").addEventListener("click", function(){ $("#modalBack").classList.add("open"); $("#pName").focus(); });
$("#cancelModal").addEventListener("click", function(){ $("#modalBack").classList.remove("open"); });
$("#modalBack").addEventListener("click", function(e){ if(e.target === this) this.classList.remove("open"); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape"){ $("#modalBack").classList.remove("open"); document.body.classList.remove("menu-open"); } });
$("#productForm").addEventListener("submit", function(e){
  e.preventDefault();
  var cat = $("#pCat").value, style = CAT_STYLE[cat];
  PRODUCTS.unshift({
    name: $("#pName").value.trim(), cat: cat,
    price: parseFloat($("#pPrice").value) || 0,
    stock: parseInt($("#pStock").value,10) || 0,
    sold: parseInt($("#pSold").value,10) || 0,
    icon: style.icon, grad: style.grad
  });
  prodFilter = "todos";
  $$("#prodChips .chip").forEach(function(c){ c.classList.toggle("active", c.dataset.cat==="todos"); });
  $("#prodSearch").value = "";
  renderProducts(); renderTopProducts();
  $("#modalBack").classList.remove("open");
  this.reset(); $("#pSold").value = 0;
  toast("Produto adicionado ao catálogo 🎉");
});

/* ---------------- clientes ---------------- */
var tierFilter = "todos";
function renderClients(){
  var q = $("#clientSearch").value.trim().toLowerCase();
  var list = CLIENTS.filter(function(c){
    return (tierFilter==="todos" || c.tier===tierFilter) &&
      (!q || c.name.toLowerCase().indexOf(q)>-1 || c.city.toLowerCase().indexOf(q)>-1);
  });
  $("#clientTable").innerHTML = list.map(function(c,i){
    return "<tr>"+'<td class="cell-main"><div class="cell-user">'+avatarHTML(c.name,i)+"<div>"+esc(c.name)+"<small>"+esc(c.email)+"</small></div></div></td>"+
      '<td data-label="Cidade" class="muted">'+esc(c.city)+"</td>"+
      '<td data-label="Pedidos">'+NUM.format(c.orders)+"</td>"+
      '<td data-label="Total gasto" class="money">'+BRL2.format(c.spent)+"</td>"+
      '<td data-label="Nível"><span class="pill '+c.tier+'">'+TIER_LABEL[c.tier]+"</span></td></tr>";
  }).join("");
  $("#clientEmpty").hidden = list.length > 0;
}
$("#clientCards").innerHTML =
  miniCard("Clientes ativos", "8.642", "▲ 8,1% no mês", "i-users", "#2563eb", "rgba(37,99,235,.13)")+
  miniCard("Clientes VIP", NUM.format(CLIENTS.filter(function(c){return c.tier==="vip";}).length*214), "compram toda semana", "i-spark", "#d97706", "rgba(217,119,6,.15)")+
  miniCard("Novos esta semana", "128", "▲ 22% vs. semana passada", "i-target", "#059669", "rgba(5,150,105,.14)");
$("#clientChips").addEventListener("click", function(e){
  var chip = e.target.closest(".chip"); if(!chip) return;
  $$("#clientChips .chip").forEach(function(c){c.classList.toggle("active",c===chip);});
  tierFilter = chip.dataset.tier; renderClients();
});
$("#clientSearch").addEventListener("input", renderClients);

/* ---------------- notificações ---------------- */
$("#notifList").innerHTML = NOTIFS.map(function(n){
  return '<div class="notif"><span class="n-ico" style="background:'+n.bg+';color:'+n.color+'"><svg><use href="#'+n.icon+'"/></svg></span>'+
    "<div><p>"+n.text+"</p><time>"+n.time+"</time></div></div>";
}).join("");
$("#notifBtn").addEventListener("click", function(e){
  e.stopPropagation();
  $("#notifPanel").classList.toggle("open");
  $("#searchResults").classList.remove("open");
});
$("#markRead").addEventListener("click", function(){
  $("#notifDot").style.display = "none";
  $("#notifPanel").classList.remove("open");
  toast("Notificações marcadas como lidas ✓");
});
document.addEventListener("click", function(e){
  if(!e.target.closest(".notif-wrap")) $("#notifPanel").classList.remove("open");
  if(!e.target.closest(".search-wrap")) $("#searchResults").classList.remove("open");
});

/* ---------------- busca geral ---------------- */
$("#globalSearch").addEventListener("input", function(){
  var q = this.value.trim().toLowerCase(), box = $("#searchResults");
  if(q.length < 2){ box.classList.remove("open"); box.innerHTML=""; return; }
  var results = [];
  PRODUCTS.forEach(function(p){ if(p.name.toLowerCase().indexOf(q)>-1) results.push({view:"produtos", title:p.name, sub:"Produto · "+BRL2.format(p.price), q:p.name}); });
  CLIENTS.forEach(function(c){ if(c.name.toLowerCase().indexOf(q)>-1) results.push({view:"clientes", title:c.name, sub:"Cliente · "+c.city, q:c.name}); });
  ORDERS.forEach(function(o){ if(o.id.toLowerCase().indexOf(q)>-1 || o.client.toLowerCase().indexOf(q)>-1) results.push({view:"pedidos", title:"Pedido "+o.id, sub:o.client+" · "+STATUS_LABEL[o.status], q:o.id}); });
  results = results.slice(0,7);
  box.innerHTML = results.length
    ? results.map(function(r){ return '<button data-sview="'+r.view+'" data-sq="'+esc(r.q)+'"><span><b>'+esc(r.title)+"</b><small>"+esc(r.sub)+"</small></span></button>"; }).join("")
    : '<div class="search-empty">Nada encontrado para "'+esc(this.value.trim())+'".</div>';
  box.classList.add("open");
});
$("#searchResults").addEventListener("click", function(e){
  var btn = e.target.closest("[data-sview]"); if(!btn) return;
  var view = btn.dataset.sview, q = btn.dataset.sq;
  goTo(view);
  if(view === "produtos"){ $("#prodSearch").value = q; renderProducts(); }
  if(view === "clientes"){ $("#clientSearch").value = q; renderClients(); }
  if(view === "pedidos"){ $("#orderSearch").value = q; renderOrders(); }
  $("#searchResults").classList.remove("open");
  $("#globalSearch").value = "";
});

/* ---------------- configurações ---------------- */
$("#storeForm").addEventListener("submit", function(e){
  e.preventDefault();
  var name = $("#storeName").value.trim();
  if(name) $(".brand-name").textContent = name;
  toast("Dados da loja salvos com sucesso ✓");
});
$$(".switch[data-pref]").forEach(function(sw){
  sw.addEventListener("click", function(){
    sw.classList.toggle("on");
    toast(sw.dataset.pref + (sw.classList.contains("on") ? " ativado ✓" : " desativado"));
  });
});
$("#accentSwatches").addEventListener("click", function(e){
  var btn = e.target.closest(".swatch-btn"); if(!btn) return;
  $$(".swatch-btn").forEach(function(b){ b.classList.toggle("active", b===btn); });
  document.documentElement.style.setProperty("--accent", btn.dataset.accent);
  document.documentElement.style.setProperty("--accent2", btn.dataset.accent2);
  drawChart($$("#periodSeg button.active")[0].dataset.period);
  toast("Cor do painel atualizada 🎨");
});

/* ---------------- início ---------------- */
renderOrders();
renderSales();
renderProducts();
renderClients();
drawChart("30d");
animateCounters();
animateBars("#weekBars");
animateProgress();
setTimeout(function(){ toast("Bem-vindo de volta, Jonathan! Você tem "+ORDERS.filter(function(o){return o.status==="pendente";}).length+" pedidos aguardando pagamento."); }, 700);
