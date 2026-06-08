

# 📄 Ticket Management System

מבחן בית – Full Stack (Laravel + React + SQL Server)

---

# 🧩 חלק א' – Backend (Laravel)

## 📌 ישויות

### Users
משתמשים במערכת אשר יכולים להיות משויכים לפניות.

### Tickets
- id
- title
- description
- status (open / in_progress / closed)
- priority (low / medium / high)
- assigned_user_id
- created_at
- updated_at

---

## 🔌 API

- יצירת פנייה (POST /api/tickets)
- עדכון פנייה (PUT /api/tickets/{id})
- שינוי סטטוס (PATCH /api/tickets/{id}/status)
- שיוך משתמש לפנייה
- שליפת פניות עם פילטרים (status / priority / user)
- מיון לפי תאריך יצירה

---

## 🧠 לוגיקה עסקית

- לא ניתן לסגור פנייה ללא משתמש משויך
- פניות בעדיפות גבוהה (high) שלא טופלו מעל 48 שעות חוזרות ל־open אוטומטית

---

## 🗄️ Database

- שימוש ב־Migrations
- שימוש ב־SQL Server
- קשר בין Users ל־Tickets

---

## 🔎 שאילתה מורכבת

בוצע שימוש ב־Query Builder לשליפת פניות עם:
- סינון לפי משתמש / סטטוס / עדיפות
- מיון לפי תאריך יצירה

---

# 🧩 חלק ב' – שיפור קוד קיים

במהלך העבודה נמצא קוד שהיה כתוב בצורה לא תקינה ולא בהתאם ל־Best Practices של Laravel.

## הבעיה בקוד:
- פונקציה הוגדרה מחוץ ל־Controller (מחוץ למחלקה)
- גרם לשגיאת קומפילציה (syntax error)
- חוסר סדר וארגון בקוד

## השיפור שבוצע:
- הועברה הפונקציה לתוך המחלקה המתאימה (Controller)
- נשמר מבנה תקין של Laravel Controller
- הובטח שכל הפונקציות יהיו בתוך המחלקה בלבד

## תוצאה:
הקוד כעת תקין, מסודר ועובד בהתאם לסטנדרטים של Laravel.


# 🧩 חלק ג' – Frontend

בחלק זה פותח ממשק משתמש בסיסי באמצעות React ו־JavaScript לעבודה מול ה־API של המערכת.

## 📌 הצגת רשימת פניות
- מוצגת רשימה של כל הפניות (Tickets) מהשרת
- כל פנייה כוללת: כותרת, תיאור, סטטוס, עדיפות ומשתמש משויך
- הנתונים נטענים בזמן טעינת הדף באמצעות קריאה ל־API

## ➕ יצירת פנייה חדשה
- קיימת טופס יצירה לפנייה חדשה
- המשתמש מזין:
  - title
  - description
  - priority
  - assigned user (אופציונלי)
- בלחיצה על כפתור "Add" נשלחת בקשה לשרת ונוצרת פנייה חדשה

## 🔄 שינוי סטטוס פנייה
- ניתן לעדכן סטטוס של פנייה קיימת
- סטטוסים אפשריים: open / in_progress / closed
- השינוי מתבצע באמצעות שליחת בקשת עדכון לשרת (PUT / PATCH)
- לאחר עדכון, הרשימה מתרעננת אוטומטית

## ⚙️ טכנולוגיה
- שימוש ב־React (JavaScript)
- שימוש ב־Fetch API לתקשורת עם השרת
- ניהול מצב באמצעות useState ו־useEffect

## חלק ד' – בונוס: פריסת מערכת ב-AWS (Deployment Architecture)

המערכת ניתנת לפריסה בענן AWS בצורה מאובטחת, סקלבילית ונגישה.

### Backend (Laravel)
- פריסת השרת כ־Docker Container
- הרצה באמצעות AWS ECS עם Fargate (Serverless)
- שימוש ב־Application Load Balancer לניהול תעבורה ו־HTTPS

### Database (SQL Server)
- שימוש ב־AWS RDS (SQL Server)
- מסד הנתונים ממוקם ב־Private Subnet
- גישה מוגבלת רק לשרת האפליקציה

### Frontend (React)
- בניית הפרויקט כקבצים סטטיים (build)
- אחסון ב־AWS S3
- הפצה גלובלית באמצעות AWS CloudFront (CDN)

### משימות מתוזמנות
- שימוש ב־Laravel Scheduler להרצת משימות רקע
- ניתן גם לממש באמצעות AWS EventBridge + Lambda