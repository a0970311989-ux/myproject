let 今天 =new Date();
今天.setHours(0,0,0,0);
let 表演日期 = new Date("2027,8,8");

let 相差天數 = (表演日期-今天)/(1000*60*60*24);
document.getElementById("功能1").textContent="距離開始還有"+相差天數+"天";