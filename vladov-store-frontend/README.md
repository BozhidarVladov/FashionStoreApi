# Vladov Fashion Store

React и Vite интерфейс за каталога на C# проекта.

## Стартиране

1. От основната папка стартирай бекенда с `dotnet run --no-launch-profile --urls http://localhost:5011`.
2. В тази папка изпълни `npm install`.
3. Задай `VITE_BACKEND_URL=http://localhost:5011` в локален файл `.env.local`.
4. Изпълни `npm run dev` и отвори показания адрес.

По подразбиране Vite препраща заявките към порт 5010. За публикуван интерфейс може да се зададе `VITE_API_BASE_URL` с адреса на API, включително `/api`.

За обяснение на компонентите и state виж [React ръководството](REACT_GUIDE_BG.md).

## Проверки

- `npm run lint` проверява кода.
- `npm test` проверява помощните функции за каталога.
- `npm run build` създава готовата версия.
- От основната папка `dotnet test VladovClothingStore.Tests/VladovClothingStore.Tests.csproj` изпълнява тестовете.

## Основни части

- `src/components/` съдържа каталога, галерията, избора на размер, количката, поръчката и управлението.
- `src/hooks/useStore.js` свързва филтрите, количката, любимите и историята.
- `src/hooks/useCart.js` управлява количествата и наличностите.
- `src/hooks/useCatalog.js` зарежда каталога и обозначава пробните данни при липса на връзка.
- `src/services/` съдържа заявките към API.
- `src/styles.css` съдържа стиловете за различните екрани.

Количката, любимите и историята се пазят в текущия браузър. Поръчките се изпращат към API с наложен платеж. При пробни данни изпращането е изключено. Управлението се отваря от долната част на страницата и използва съществуващия административен вход.

## Преди реални продажби

- Началните наличности и цените са примерни. Замени ги с действителните данни.
- Допълнителни снимки има за трите артикула Nike. За останалите могат да се добавят адреси през управлението.
- Мерките за Nike са ориентировъчни. За другите марки провери таблиците на производителя.
- Провери правата за използване на снимките.
- Прегледай ролите на съществуващите профили и регистрацията. В текущия бекенд новите регистрации получават администраторска роля. Това трябва да се промени преди публично пускане.
- Провери настройките и ключовете за публичната среда преди пускане.

При стартиране бекендът прилага миграциите. Локалните архиви на базата се пазят в `.catalog-backups/` и не се качват в Git.

## Източници на примерните снимки

- Nike Air Jordan Hoodie: https://bundlclothing.co.uk/products/air-jordan-hoodie-60532
- Nike Swoosh Hoodie: https://www.nike.com/nl/en/t/nike-solo-swoosh-mens-pullover-hoodie-VXBNUCfm/HV1082-063
- Nike Air Hoodie: https://www.nike.com/t/air-mens-fleece-pullover-hoodie-zWqFsyNt/IF1266-072
- HUGO Hoodie: https://www.hugoboss.com/us/stacked-logo-hoodie-in-a-relaxed-fit/hbna50553395_001.html
- TNF Nuptse Jacket: https://kith.com/collections/jackets/products/nf0a3xeo-gof
- Nike Jacket: https://www.nike.com/t/air-mens-windrunner-track-jacket-dcOnNeuS
- Размери Nike: https://www.nike.com/id/size-fit/mens-tops-alpha
- Банер: https://images.unsplash.com/photo-1523398002811-999ca8dec234
