# Real Madrid Club Hub

Bu loyiha Real Madrid haqida tayyorlangan React fan-sayt. Saytda klub tarixi, afsonaviy futbolchilar, hozirgi tarkib va Santiago Bernabeu stadioni haqida ma’lumot beriladi.

## Real Madrid haqida

Real Madrid Club de Futbol 1902-yilda tashkil topgan va futbol tarixidagi eng muvaffaqiyatli klublardan biri hisoblanadi. Klub:
- Yevropadagi katta musobaqalarda rekord darajadagi natijalar qayd etgan
- Katta tarixiy futbolchilarni yetishtirgan va jalb qilgan
- Madrid shahrining sport ramzlaridan biriga aylangan

## Sayt bo‘limlari

- `Home`: klub haqida umumiy kirish va asosiy statistik ko‘rsatkichlar
- `History`: tarixiy davrlar va yirik trofeylar
- `Players`: jamoaning muhim zamonaviy futbolchilari
- `Legends`: Real Madrid afsonalari
- `Stadium`: Santiago Bernabeu stadioni haqida ma’lumot

## Asosiy funksiyalar

- `react-router-dom` bilan sahifalararo marshrutlash
- `WikiImage` komponenti orqali Wikipedia API’dan rasm yuklash
- Trofeylar bo‘limida lokal rasmlar (`src/assets/trophies`)
- Mobil va desktop uchun responsive dizayn

## Texnologiyalar

- React 19
- React Router DOM 7
- React Scripts 5
- CSS

## Ishga tushirish

```bash
npm install
npm start
```

Production build:

```bash
npm run build
```

Test:

```bash
npm test
```
