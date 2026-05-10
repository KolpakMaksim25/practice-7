# Practice 7 - Parallel vs Sequential I/O (Node.js)

## 📌 Опис
Цей репозиторій містить виконані завдання з теми асинхронності Node.js:
- послідовне та паралельне читання файлів
- обробка часткових помилок
- використання Promise.all та Promise.allSettled
- робота з threadpool через crypto.pbkdf2

---

## 🚀 Як запускати

Кожне завдання запускається через Node.js:

```bash
node sequential_file_reads.js 3000
node parallel_reads.js 3000
node handle_partial_failures.js 3000
node threadpool_limit.js 3000

## 📂 Виконані завдання

✔ 7.1 Sequential File Reads  
✔ 7.2 Parallel Reads  
✔ 7.3 Handle Partial Failures  
✔ 7.4 Threadpool Limit

## 🧪 Перевірка

Усі завдання виконано та перевірено через:

eu-node-basics-workshop

Статус: [COMPLETED]

## 🧠 Висновок

У роботі було розглянуто:
- асинхронність Node.js
- Promise.all / Promise.allSettled
- I/O операції
- threadpool і CPU-bound задачі