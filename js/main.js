var Inheritance = 10000000;
var your_wife = prompt("Do like wife ?"); // اكتب "yes" أو غيرها
var wife_children = Inheritance * (1 / 6);
var The_children_is_share = Inheritance - wife_children;
var sons = Number(prompt("Enter number of sons ?"));
var daughters = Number(prompt("Enter number of daughters ?"));

// تحديد المبلغ المتبقي حسب وجود الزوجة
var remaining = Inheritance;
if (your_wife == "yes") {
  console.log("wife = " + wife_children);
  remaining = The_children_is_share;

  // حساب نصيب الأولاد والبنات حسب الحالات
  if (sons > 0 && daughters > 0) {
    // أولاد وبنات معاً: الولد ضعف البنت
    var total_Parts = sons * 2 + daughters;
    var one_Part = remaining / total_Parts;

    var single_Son_Share = one_Part * 2;
    var single_Daughter_Share = one_Part;

    console.log(
      "عدد الأولاد: " + sons + " | نصيب الولد الواحد: " + single_Son_Share,
    );
    console.log(
      "عدد البنات: " +
        daughters +
        " | نصيب البنت الواحدة: " +
        single_Daughter_Share,
    );
  } else if (sons > 0 && daughters == 0) {
    // أولاد ذكور فقط
    var single_Son_Share = remaining / sons;
    console.log(
      "عدد الأولاد: " + sons + " | نصيب الولد الواحد: " + single_Son_Share,
    );
  } else if (sons == 0 && daughters > 0) {
    // بنات فقط
    if (daughters == 1) {
      var single_Daughter_Share = remaining / 2;
      console.log("بنت واحدة | نصيبها: " + single_Daughter_Share);
    } else {
      var total_Daughters_Share = (remaining * 2) / 3;
      var single_Daughter_Share = total_Daughters_Share / daughters;
      console.log(
        "عدد البنات: " +
          daughters +
          " | نصيب البنت الواحدة: " +
          single_Daughter_Share,
      );
    }
  } else {
    // لا يوجد أولاد ولا بنات
    if (your_wife == "yes") {
      console.log("لا يوجد أولاد ولا بنات | نصيب الزوجة: " + wife_not_children);
    } else {
      console.log("لا يوجد أولاد ولا بنات ولا زوجة");
    }
  }
} else {
  console.log("not wife");
  remaining = Inheritance;
}
