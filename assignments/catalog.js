/* Catalog of interactive assignments, shown on assignments/index.html.
   To add an assignment: add an entry here (newest first).
     id       = folder name, and the progress key used by its pages ("csa:<id>")
     requires = id of an assignment that should be done first (optional)
     parts    = one entry per part page; stages = number of stages on that page */
window.CATALOG = [
  {
    id: "exam-queue-stack-classes",
    title: "תרגול למבחן: תור, מחסנית ומחלקות",
    course: "מבני נתונים",
    blurb: "מאגר שני של שאלות בסגנון הבגרות (899271): 7 שאלות על תור, 7 על מחסנית ו-7 על מחלקות ועצמים. מעקב, \"מה מבצעת הפעולה\", כתיבת פעולות, תור ומחסנית של עצמים, בנאי מעתיק וסיבוכיות. בכל שאלה רמזים ובדיקה בדף; הפתרונות אצל המורה.",
    tags: ["תרגול למבחן", "תור", "מחסנית", "מעקב", "סיבוכיות", "מערך של עצמים", "עצם מורכב", "Unit4.CollectionsLib"],
    parts: [
      { title: "תור", href: "exam-queue-stack-classes/part-1.html", min: 290, stages: 7 },
      { title: "מחסנית", href: "exam-queue-stack-classes/part-2.html", min: 270, stages: 7 },
      { title: "מחלקות ועצמים", href: "exam-queue-stack-classes/part-3.html", min: 290, stages: 7 }
    ]
  },
  {
    id: "exam-stack-classes",
    title: "תרגול למבחן: מחסנית ומחלקות",
    course: "מבני נתונים",
    blurb: "מאגר שאלות בסגנון הבגרות לבחירה חופשית: 8 שאלות על מחסנית (מעקב, כתיבת פעולות וסיבוכיות), 6 שאלות על מחלקות, מערך של עצמים ועצם מורכב, ועוד 6 שאלות על מחלקות בחלק 3. בכל שאלה יש רמזים, והפתרונות עם רשימת בדיקה עצמית בדף נפרד שהמורה מחלק. מבחן לדוגמה: 2 שאלות מכל חלק, כ-150 דקות.",
    tags: ["תרגול למבחן", "מחסנית", "מעקב", "סיבוכיות", "מערך של עצמים", "עצם מורכב", "Unit4.CollectionsLib"],
    parts: [
      { title: "מחסנית", href: "exam-stack-classes/part-1.html", min: 75, stages: 8 },
      { title: "מחלקות ועצמים", href: "exam-stack-classes/part-2.html", min: 75, stages: 6 },
      { title: "מחלקות ועצמים, המשך", href: "exam-stack-classes/part-3.html", min: 90, stages: 6 }
    ]
  },
  {
    id: "bus-line",
    title: "שרשרת חוליות: קו אוטובוס",
    course: "מבני נתונים",
    blurb: "תרגיל הסיכום של יחידת שרשרת החוליות: קו אוטובוס שנשמר כשרשרת של תחנות. מוסיפים תחנות, מחשבים זמני נסיעה, מכניסים ומוציאים תחנות באמצע הקו, ובונים את הדרך חזרה.",
    tags: ["שרשרת חוליות", "Node<T>", "הכנסה והוצאה", "שרשרת בתוך מחלקה", "היפוך", "סיבוכיות", "Unit4.CollectionsLib", "Console"],
    parts: [
      { title: "בונים את הקו", href: "bus-line/part-1.html", min: 70, stages: 4 },
      { title: "משנים את הקו", href: "bus-line/part-2.html", min: 70, stages: 5 }
    ]
  },
  {
    id: "cafe-orders",
    title: "מחסנית ותור: מערכת הזמנות לבית קפה",
    course: "מבני נתונים",
    blurb: "תרגיל הסיכום של יחידת המחסנית והתור: הזמנות מחכות בתור, הזמנות שהוגשו נכנסות למחסנית, ואפשר לבטל הזמנה, לבטל הגשה, להקדים הזמנה דחופה ולהפיק דוחות.",
    tags: ["מחסנית", "תור", "מעבר בלי להרוס", "ביטול (Undo)", "סיבוכיות", "Unit4.CollectionsLib", "Console"],
    parts: [
      { title: "בונים את המערכת", href: "cafe-orders/part-1.html", min: 65, stages: 4 },
      { title: "ניהול התור", href: "cafe-orders/part-2.html", min: 70, stages: 5 }
    ]
  },
  {
    id: "restaurant-abstract",
    title: "שדרוג המסעדה: מחלקה מופשטת וממשקים",
    course: "תכנות מונחה עצמים",
    blurb: "מטלת המשך למסעדה במסוף: MenuItem הופכת למופשטת, כל פריט נשלח לעמדה שלו, התפריט ממוין לפי מחיר, ומשקאות וקינוחים מקבלים מחיר של שעה שמחה.",
    tags: ["מחלקה מופשטת", "פעולה מופשטת", "ממשקים", "רב-צורתיות", "IComparable", "List<T>", "Console"],
    requires: "oop-restaurant",
    parts: [
      { title: "מחלקה מופשטת", href: "restaurant-abstract/part-1.html", min: 60, stages: 3 },
      { title: "ממשקים", href: "restaurant-abstract/part-2.html", min: 65, stages: 3 }
    ]
  },
  {
    id: "wpf-restaurant",
    title: "מסעדה בחלון WPF",
    course: "תכנות מונחה עצמים",
    blurb: "מטלת המשך: מחברים את המחלקות של המסעדה לחלון WPF, עם טבלת תפריט, הזמנה, כפתורים והוספת פריטים חדשים.",
    tags: ["המרת טיפוסים", "WPF", "DataGrid", "כימוס", "ירושה", "רב-צורתיות", "צבירה"],
    requires: "oop-restaurant",
    parts: [
      { title: "מכינים את החלון", href: "wpf-restaurant/part-1.html", min: 65, stages: 4 },
      { title: "ההזמנה בחלון", href: "wpf-restaurant/part-2.html", min: 55, stages: 4 }
    ]
  },
  {
    id: "oop-restaurant",
    title: "מסעדה: מערכת הזמנות במסוף",
    course: "תכנות מונחה עצמים",
    blurb: "מטלת סיכום: בונים מאפס אפליקציית מסוף שמנהלת הזמנות במסעדה, ומשתמשים בכל ארבעת העקרונות.",
    tags: ["כימוס", "ירושה", "רב-צורתיות", "צבירה", "List<T>", "Console"],
    parts: [
      { title: "פריטי התפריט", href: "oop-restaurant/part-1.html", min: 60, stages: 3 },
      { title: "ההזמנה והתוכנית", href: "oop-restaurant/part-2.html", min: 65, stages: 3 }
    ]
  }
];
