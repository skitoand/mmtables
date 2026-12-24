# Review — журнал выкладок MIndMapTable

## 24.12.2026 — вставка изображений из буфера обмена

- Опубликован `75e2e8415314858651d863aff195b4e5a60766d8` из [PR 61](https://github.com/skitoand/mmtables/pull/61). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51570183155) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-105629-before-deploy.tar.gz`.
- Вставка изображений на холст использует данные события paste. Сочетания Command+V и Ctrl+V передают управление браузеру.
- В WebKit проверены события клавиатуры и вставки PNG, вставка фигуры, перенос файла и повторное открытие документа. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — выравнивание стрелки при небольшом смещении

- Опубликован `9505e8c61a4ee30e7bc8193094aeda36c3cceef8` из [PR 59](https://github.com/skitoand/mmtables/pull/59). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51567629821) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-104611-before-deploy.tar.gz`.
- При расхождении встречных точек крепления до трёх единиц холста узкий маршрут отображается одной вертикалью или горизонталью. Сохранённые координаты привязок остаются прежними.
- Проверены обе оси, дробные значения и граница допуска. В WebKit проверены перемещение фигуры и повторное открытие с ненулевым смещением. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — выпрямление стрелки при перемещении фигуры

- Опубликован `09b3c70c57bc3776ff665bb75b55be59f1672c8c` из [PR 57](https://github.com/skitoand/mmtables/pull/57). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51562165448) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-100743-before-deploy.tar.gz`.
- Когда обращённые друг к другу точки крепления оказываются на одной оси, прямоугольная стрелка выпрямляется. При переходе через ось промежуточный отрезок меняет направление без петли.
- Геометрические тесты проверяют четыре направления и дробные координаты. В WebKit нижнюю фигуру переместили влево через ось и вернули на неё, после повторного открытия стрелка осталась прямой. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — вставка объектов в видимую область и перенос изображений из папки

- Опубликован `65d74ac72b15c5635d5ed9aca2924ae94e1abd2d` из [PR 55](https://github.com/skitoand/mmtables/pull/55). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51556897170) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-093600-before-deploy.tar.gz`.
- При вставке учитываются отрицательные координаты исходных фигур, положение видимой области и панели формата. Изображения из файлового менеджера вставляются на холст в месте отпускания.
- Локальная проверка WebKit при 200% охватывает вставку с отрицательными координатами, прокрутку, перенос PNG и повторное открытие документа. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — совмещение и перемещение участков прямоугольной стрелки

- Опубликован `62a999469c7060a72f8a5508f9b5679b52e83b81` из [PR 53](https://github.com/skitoand/mmtables/pull/53). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51551919299) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-090705-before-deploy.tar.gz`.
- Для перпендикулярных сторон редактор строит маршрут с одним или тремя поворотами. Встречные наложенные отрезки удаляются, а совмещение соседних участков объединяет их в одну линию.
- В WebKit при масштабе 200% проверены горизонтальное перетаскивание вертикальных участков, совмещение горизонталей и сохранение результата при повторном открытии. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — изменение маршрута прямоугольных стрелок

- Опубликован `ed3f9b03c062923cad1cb29f168ca0d367b8b5da` из [PR 51](https://github.com/skitoand/mmtables/pull/51). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51548188160) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-084428-before-deploy.tar.gz`.
- В закрытом поле маршрута виден значок. Участок выбранной прямоугольной стрелки можно тянуть за линию или средний маркер. При привязке к одноимённым сторонам объектов автоматический маршрут проходит снаружи.
- В WebKit при масштабе 151% проверены обе оси перетаскивания и сохранение маршрута. На изолированной копии рабочего листа участок сдвинут на 65 экранных пикселей с сохранением обоих концов и геометрии при повторной загрузке. Сервис активен, установленный SHA и публичные HTML, JS, CSS подтверждены, /api/me вернул HTTP 200.

## 24.12.2026 — группировка через панель «Положение»

- Опубликован `ddcbf65733ba03d283f5fea6414770ffc7778daa` из [PR 49](https://github.com/skitoand/mmtables/pull/49). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51545133876) завершились успешно.
- Резервная копия до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-082538-before-deploy.tar.gz`.
- Кнопка «Группировать» вызывает команду группировки выделенных фигур. В WebKit проверены совместное перемещение изображения и подписи и восстановление группы и координат после загрузки.
- Сервис активен, установленный SHA подтверждён, публичные HTML и JS совпали с коммитом, /api/me вернул HTTP 200.

## 24.12.2026 — сохранение координат фигур внутри пересекающихся фреймов

- Опубликован `cb1ac253e4e452f8e535475752c5d792629ca238` из [PR 47](https://github.com/skitoand/mmtables/pull/47). [Проверка и деплой](https://github.com/skitoand/mmtables/actions/runs/51543148512).
- При сравнении снимков фигуры сопоставляются по идентификаторам. Пока фигура остаётся в тех же пределах фреймов, перемещение сохраняет её принадлежность.
- Проверка в WebKit на изолированной копии рабочего документа воспроизвела первый сдвиг на третьем листе. Стрелка отправила только поле `left`, перетаскивание по двум осям — `left` и `top` той же фигуры. Полное сравнение с исходной версией подтвердило сохранность остальных данных.
- Бэкап до выкладки — `/opt/apps/backups/mmtable-PROD-BACKUP-20261224-081324-before-deploy.tar.gz`. Установленный SHA подтверждён, сервис активен, публичные HTML, JS и CSS совпали с коммитом, /api/me вернул HTTP 200.

## 24.12.2026 — журнал документов, сохранение изменившихся полей и выбор на рабочем столе

- Опубликован `5f0381fc995b2af56f8437ab6aee25d080be5f81` из [PR 46](https://github.com/skitoand/mmtables/pull/46). [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/51541719341) подтвердил выкладку со второй попытки. В первой попытке заключительная загрузка HTML с runner превысила 15 секунд.
- Резервные копии в `/opt/apps/backups/` — `mmtable-PROD-BACKUP-20261224-080458-before-deploy.tar.gz` и `mmtable-PROD-BACKUP-20261224-080836-before-deploy.tar.gz`.
- SQLite фиксирует открытия, обновления, передачу собственного сеанса, запросы редактирования и сохранённые поля. Клиент передаёт изменения относительно подтверждённой версии. Стрелки сдвигают выделение, а выбор фрейма работает по названию и контуру.
- Прошли 57 тестов Python и проверки WebKit. Публичные HTML, JS и CSS совпали с коммитом, API ответил HTTP 200, таблица журнала появилась в рабочей БД.

## 2026-12-18 — прямоугольные стрелки

- Опубликован `d8e51e28b3622fe56112b723cf134f68e359aa79` из [PR 43](https://github.com/skitoand/mmtables/pull/43). Проверка и деплой в [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/50228042181) прошли успешно.
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261218-045405-before-deploy.tar.gz`.
- При отрисовке перестраиваются маршруты с диагоналями. Для обращённых друг к другу перпендикулярных сторон автоматический маршрут проходит через один угол.
- Публичный app.js совпал с коммитом, /api/me вернул HTTP 200. Локально и на скачанном с продакшена app.js прошли тесты геометрии и 3 750 комбинаций координат, сторон и изгибов.

## 2026-12-16 — отключение инструмента после первой фигуры

- Опубликован `93288350683077b11da422615d76ed7947272175` из [PR 41](https://github.com/skitoand/mmtables/pull/41). Проверка и деплой в [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49876361337) прошли успешно.
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-184851-before-deploy.tar.gz`.
- После создания фигуры, линии или фрейма автоматически включается выделение. Сохранилась возможность рисовать поверх объектов и отменять действие через Escape.
- Локально проверено в WebKit и Firefox. Публичные index.html, app.js и styles.css совпали с коммитом, /api/me вернул HTTP 200. WebKit с опубликованными файлами и изолированной БД прошёл проверку отключения инструмента, вложенности, Escape и перезагрузки.

## 2026-12-16 — рисование внутри фреймов и поверх объектов

- Опубликован `dcdbadcc4e64f576b08df5afb07d07ec6137e889` из [PR 39](https://github.com/skitoand/mmtables/pull/39). [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49873924348) завершил verify и deploy успешно.
- Резервная копия до обновления `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-183714-before-deploy.tar.gz`. Первая попытка установила файлы, затем истекло время проверки публичного URL. Перед повторным деплоем того же SHA создана копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-184130-before-deploy.tar.gz`.
- Фигуры, линии и фреймы можно рисовать подряд поверх объектов до Escape или смены режима. Новые объекты получают родительский фрейм при создании.
- Прошли 56 тестов Python, тесты фреймов и масштаба. Публичные index.html, app.js и styles.css совпали с коммитом, /api/me вернул HTTP 200. В WebKit и Firefox с этими файлами и изолированной БД проверены кнопки панели, курсор, повторное рисование, вложенность, Escape и перезагрузка при масштабе 90%.

## 2026-12-16 — сохранение перед перехватом и масштабирование на тачпаде

- Опубликован `c1c90ff2874dda841d5d993de9fa790edfc1f1cf` из [PR 37](https://github.com/skitoand/mmtables/pull/37). В [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49871822989) успешно завершены verify и deploy.
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-182657-before-deploy.tar.gz` подтверждена журналом Actions.
- Сервер сохраняет правки и передаёт редактирование владельцу в одной транзакции. Запрос без подтверждения истекает через 30 секунд.
- При масштабировании изменения группируются по кадрам. Приложение пересчитывает границы и сохраняет масштаб после жеста.
- Локально прошли 56 тестов Python и проверки JavaScript. В WebKit проверены передача с выключенным автосохранением, ошибка записи, блокировки и линии. В WebKit и Firefox проверено масштабирование на 160 объектах.
- На проде SHA-256 публичных index.html, app.js и styles.css совпали с коммитом. GET /api/me и OPTIONS для edit-transfer вернули HTTP 200. WebKit загрузил app.js?v=20261216-smooth-zoom и обе новые функции. Пользовательские документы для проверки не редактировались.

## 2026-12-16 — передача редактирования и сохранение угла линии

- Опубликован `dffc4f7016eca5552dd2433f763d9628ad938713` из [PR 35](https://github.com/skitoand/mmtables/pull/35). В [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49858475558) успешно завершены verify и deploy.
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-172356-before-deploy.tar.gz` подтверждена журналом Actions.
- При перемещении концов линии сохраняется новый угол. Редактор может запросить передачу, текущий редактор может сохранить правки и передать управление или отказать. Владелец может забрать редактирование после подтверждения. В SQLite добавлены таблица edit_requests и триггер очистки запросов.
- Локально прошли 56 тестов Python, проверки JavaScript и три теста WebKit для линий, передачи между пользователями и блокировок во встроенных документах.
- На проде SHA-256 публичных index.html, app.js и styles.css совпали с коммитом. GET /api/me и OPTIONS для маршрута edit-transfer вернули HTTP 200. Пользовательские документы для проверки не редактировались.

## 2026-12-16 — короткие ссылки и панель просмотра

- Опубликован `8fc6bbcc27b6f0b392061f45ddf7a3c8112b1bc4` из [PR 33](https://github.com/skitoand/mmtables/pull/33). [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49817733118).
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-141817-before-deploy.tar.gz`.
- Первый лист открывается по `/ID`, остальные по `/ID/номер`. Сохранена поддержка старых адресов. Убрано наложение кнопки комментариев на меню и скрыты недоступные действия на панели просмотра.
- Локально прошли 55 тестов Python и проверки JS. В Firefox проверены два листа, роли и встроенная панель.
- На проде verify и deploy успешны. app.js и styles.css совпали с коммитом. В Firefox проверены оба формата ссылки, роль гостя и вид панели при масштабе 84%.

## 2026-12-16 — единая ссылка на документ

- В прод опубликован `2543cbd5f1d72feb5f7e716277a0248c122b3187` из [PR 31](https://github.com/skitoand/mmtables/pull/31). [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49807573277).
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261216-132722-before-deploy.tar.gz`.
- Адрес листа совпадает с копируемой ссылкой. Участник получает свою роль, остальным доступен просмотр при включённом общем доступе. Действующие старые ссылки перенаправляют на документ.
- Локально прошли 55 тестов Python и проверки JavaScript. В Firefox проверены вход из гостевого просмотра, режим редактора, смена роли и отключение общего доступа.
- На проде verify и deploy успешны. Опубликованный app.js совпал с коммитом. В Firefox гость открыл лист по обычной ссылке с ролью читателя, проверена форма входа.

## 2026-12-14 — публичная ссылка на текущий лист, тикет №00224

- В прод опубликован `f920efdf883e007e2ce13cdb03058cce2680afa0` из [PR 29](https://github.com/skitoand/mmtables/pull/29). [GitHub Actions](https://github.com/skitoand/mmtables/actions/runs/49334021574).
- Резервная копия `/opt/apps/backups/mmtable-PROD-BACKUP-20261214-162334-before-deploy.tar.gz`.
- При включённой публикации владелец, администратор и редактор копируют публичную ссылку с номером листа через меню файла и окно доступа. Внутренние ссылки требуют личного доступа. При входе и регистрации приложение объясняет, как получить доступ.
- Локально прошли 55 тестов Python и проверки JavaScript. Проверены чтение гостем и новым пользователем, отзыв публикации, выбор листа и поведение при ошибке проверки доступа.
- На проде verify и deploy успешны. Опубликованный app.js совпал с версией из коммита. В гостевой сессии публичная ссылка открыла первый лист в режиме чтения, внутренняя показала пояснение у формы входа.

## 2026-12-05 — редактирование и форматирование фреймов, рисование поверх объектов

- Production commit: `c560d4bc629c2296d3c9c936c4a431873cb7c580`; PR https://github.com/skitoand/mmtables/pull/27.
- GitHub Actions: https://github.com/skitoand/mmtables/actions/runs/47513012137.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261205-110951-before-deploy.tar.gz`.
- Печать при выделенном фрейме сразу редактирует название; первая F вводится в название. Enter подтверждает ввод, Esc возвращает прежнее название.
- Оформление названия (цвет, шрифт, размер, жирность, курсив, подчёркивание), контура (цвет, толщина, пунктир), заливки и прозрачность сохраняются при серверном сохранении и повторном открытии. Поддержаны копирование и стили по умолчанию. Пользовательский контур сохраняется и в тёмной теме.
- Рисование фреймов, фигур и линий начинается поверх существующих объектов, названий и ручек изменения размера. Исправлена обработка Escape для отмены рисования. Cache version app.js/styles.css: `20261205-frames-v1`.
- Локальные проверки на актуальном main: 54 Python-теста; Node document-save, геометрия соединителей, обрезка картинок; WebKit — ввод/отмена названия, реальное серверное сохранение/reopen, перенос оформления, тёмная тема, нулевая прозрачность, рисование поверх объектов и отмена Esc. Chrome не использовался.
- Production-проверки: verify/deploy в Actions завершились успешно; `.deployed-commit` совпал с SHA релиза; mmtable active, публичный и локальный `/api/me` HTTP 200. Публичные index.html/app.js/styles.css/document-save.js побайтово совпали с коммитом; SHA256 серверных app.js/styles.css/index.html совпали. Пользовательские production-документы для проверки не редактировались.
- Изменения собраны в отдельной рабочей копии актуального main. Исходная рабочая папка и посторонние файлы сохранены. Схема БД и пользовательские документы не изменялись.



## 2026-12-02 - Collapsed business process task executor

- Service: MMTable, including the Sfera embed; production commit `cea58335aa6e354296aa7e59a8f047b28399e813`; PR https://github.com/skitoand/mmtables/pull/23.
- Actions: https://github.com/skitoand/mmtables/actions/runs/46846590876 - verify and deployment succeeded.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261202-090025-before-deploy.tar.gz`.
- The collapsed sequential business process task displays a populated executor below its title with font-weight 400. Empty values are hidden. The original expanded field remains available. Existing task UI upgrades to revision 10; automatic height includes the additional line. Asset versions updated to `20261202-task-executor1`.
- Validation: WebKit with the actual application and local fake API covered populated/blank values, editing/collapse, 400/700 font weights, automatic height, serialization, old-card upgrade, light/dark themes and narrow viewport; screenshots inspected. Existing Node save, connector geometry and image crop checks passed; GitHub Python/Node verification passed.
- Production: public app.js/styles.css/index.html SHA256 matches source; `/api/me` HTTP 200; mmtable active and deployed commit confirmed. No customer documents changed. Live acceptance in the user's Bitrix24 session was not performed.

## 2026-11-15 — обрезка и размер картинки поменяны местами

- Сервис: MMTable; production commit `27ce1f9b8a8996062ee43811fa794dee3c958bcc`, main; PR https://github.com/skitoand/mmtables/pull/9.
- Actions: https://github.com/skitoand/mmtables/actions/runs/43700033932 — success, verify/deploy.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261115-093626-before-deploy.tar.gz`.
- Чёрные уголки и боковые метки теперь обрезают видимое окно, картинка остаётся на месте. Синие ручки масштабируют картинку и сохраняют пропорции на углах. Приглушённую картинку можно перетащить внутри окна. Кнопка «Обрезка» перенесена с вкладки «Стиль» на вкладку «Положение».
- Проверки: `node --check app.js`, `node tests/test_image_crop.cjs`, Python-тесты в GitHub Actions. Публичные `index.html` и `app.js` отдают `20261115-image-crop-swap-v1`, в `app.js` есть `resizeBoxEdges`, кнопка в `index.html` на месте, `/api/me` HTTP 200. Жесты в браузере на проде не повторялись.
- Пользовательские production-документы и схема БД не менялись.

## 2026-11-15 — обрезка картинок

- Сервис: MMTable; production commit `8bd3c064bfe98f9e283d6480fe0853eafd1cec95`, main; PR https://github.com/skitoand/mmtables/pull/8.
- Actions: https://github.com/skitoand/mmtables/actions/runs/43693131935 — success, verify/deploy.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261115-080910-before-deploy.tar.gz`.
- У выделенной картинки в панели «Формат» появилась кнопка «Обрезка». В режиме обрезки поверх картинки появляется вторая рамка в стиле Google Презентаций: чёрные угловые скобы и метки по сторонам. Её можно двигать и тянуть за края; углы сохраняют пропорции. Внешняя рамка выделения в этом режиме меняет окно обрезки и не масштабирует саму картинку. Часть картинки за пределами объекта показывается приглушённо. Обрезка сохраняется в данных фигуры и восстанавливается при повторном открытии.
- Проверки: 44 Python-теста; `node tests/test_image_crop.cjs`. Локально в браузере: кнопка видна и подсвечена в режиме обрезки, рамка садится на видимую картинку, перетаскивание и боковой край обрезают, внешний resize оставляет картинку на месте, выход из режима убирает вторую рамку. Публичный `app.js` совпал с коммитом, cache version `20261115-image-crop-v1`, `/api/me` HTTP 200.
- Пользовательские production-документы и схема БД не менялись. Перед правкой локальный `main` отставал от GitHub на уже выложенные коммиты; устаревшие незакоммиченные правки спрятаны в stash и в релиз не входили.

## 2026-10-30 — наследование стиля mindmap и перпендикулярное присоединение соединителей

- Сервис: MMTable, включая редактор внутри СФЕРЫ; production commit `f3b41a57d2b088234e2be917eb7eb1ccc0e6087d`, main; PR https://github.com/skitoand/mmtables/pull/5.
- Actions: https://github.com/skitoand/mmtables/actions/runs/41027465787 — success, verify/deploy.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261030-083546-before-deploy.tar.gz`.
- Новая соседняя ветка наследует оформление последнего соединителя; первый дочерний элемент следующего уровня наследует входящую ветку. Копируются цвет, толщина, штриховка, прозрачность, тень, наконечники, тип маршрута и зазоры; идентификаторы и текст подписи не копируются. Обновление геометрии не сбрасывает заданные наконечники и нулевые/большие зазоры.
- При произвольном присоединении к краю фактическая сторона задаёт общую нормаль для зазора и касательной кривой. Для ломаных добавляется внешний перпендикулярный подход, когда крайний сегмент противоречит стороне. Сохранённые координаты anchor/edge и пользовательские данные не переписываются.
- Новые обычные и mindmap-соединители, встроенный стиль и сброс оформления по умолчанию без стрелок. Явно выбранные существующие стили сохраняются и наследуются.
- Проверки: 44 Python-теста; Node document-save/IndexedDB; Node-регрессии геометрии всех четырёх сторон, обоих концов, обеих ориентаций ломаных и обратного направления. Настоящий локальный iframe СФЕРЫ в WebKit и Firefox: соседние/вложенные уровни, наследование наконечников и зазоров, обычный соединитель и сброс без стрелок, перпендикулярная кривая к произвольной точке края, серверное сохранение/reload. Дополнительно в обоих браузерах повторены сценарии A/B/C автосохранений, 409, offline/retry, копии, смены документа, standalone, документа больше 8 МиБ с заполненным localStorage и восстановлением IndexedDB. Chrome не использовался.
- Production health-check: mmtable/knowledge-base active; MMTable public/local `/api/me` HTTP 200; СФЕРА `/api/health` ok:true. `.deployed-commit` совпал с SHA релиза; серверные app.js/index.html и публичные app.js/index.html/document-save.js/styles.css совпали с проверенным коммитом. Геометрические регрессии дополнительно пройдены на скачанном production app.js. Cache version `20261030-mindmap-connectors-v1`.
- Релиз собран в чистой копии актуального GitHub main. Исходные незавершённые изменения в каталоге Яндекс.Диска сохранены; локальный старый патч наследования заменён опубликованной реализацией в main, повторно выкладывать его отдельно не нужно. Production-документы и SQLite-схема не изменялись.


## 2026-10-30 — большие черновики и независимое от localStorage автосохранение

- Production commit: `c452cc90fef8c7d26e242c681e07b967640df661`, main; PR https://github.com/skitoand/mmtables/pull/3.
- Actions: https://github.com/skitoand/mmtables/actions/runs/41023614630 — success (verify/deploy).
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261030-080111-before-deploy.tar.gz`.
- Причина предупреждения: полные черновики сохранялись в localStorage; в production есть документы больше 8 МБ. Старый незащищённый кэш в flushPersistDocument дополнительно мог бросить QuotaExceededError до HTTP-запроса и остановить серверное автосохранение.
- Черновики перенесены в IndexedDB с немедленным снимком в памяти, последовательной/coalesced записью, защитой позднего чтения и tombstone удаления, миграцией старых localStorage-черновиков после durable commit. UI различает pending/persisted/failed. Кэш localStorage авторизованного документа больше не стоит перед HTTP-запросом; кэш viewport также best-effort. Ошибка backup не создаёт предупреждение на каждом вводе при успешном серверном сохранении.
- Проверки: 44 Python-теста; Node — большие асинхронные черновики, миграция, позднее чтение, упорядоченное удаление, падение обоих хранилищ, очередь/версии/409. WebKit и Firefox с настоящими локальными СФЕРОЙ/MMTable: документ больше 8 МиБ, реально заполненный localStorage, серверное A/B/C, настоящий IndexedDB и восстановление после reload, отсутствие ложного предупреждения, 409 без потери текста, копия, смена документа, offline/retry и standalone. Chrome не использовался.
- Production: mmtable/knowledge-base active; MMTable local/public / и /api/me HTTP 200; Sfera /api/health ok:true. Серверные и публичные app.js/document-save.js/index.html/styles.css совпали с коммитом; .deployed-commit подтверждён. Node-проверки повторены на скачанном production-модуле. Версии `20261030-indexed-drafts-v2`.
- Пользовательские production-документы и SQLite-схема не менялись. Код подготовлен в чистой копии; исходные сторонние изменения сохранены.


## 2026-10-30 — защита текста фигур от конфликтов автосохранения

**Production commit:** `e99839900fc0df6664f7c494567d59fd9b3f1e14`, main.
**PR:** https://github.com/skitoand/mmtables/pull/1
**Деплой:** https://github.com/skitoand/mmtables/actions/runs/41019223011 — success (verify/deploy).
**Бэкап:** `/opt/apps/backups/mmtable-PROD-BACKUP-20261030-071825-before-deploy.tar.gz`.
**Статус:** OK.

- Сохранения сериализованы; ожидающие промежуточные снимки заменяются последним вводом. Версия и ID привязаны к документу, поздний ответ не меняет другой открытый документ.
- HTTP 409 больше не вызывает автоматическую загрузку сервера поверх холста. Правки сохраняются на экране, запись приостанавливается; доступны локальный черновик, восстановление, отдельная копия и скачивание JSON. Подтверждение старого снимка не удаляет более свежий черновик.
- При недоступном localStorage приложение предупреждает; копию и JSON можно сохранить прямо из памяти. На время создания копии редактирование приостанавливается. Переключение документа сохраняет до освобождения edit lock.
- Workflow запускает Python/Node проверки; production принимает только опубликованный чистый main после объединённого PR. Backup включает новый runtime при последующих выкладках; сервер записывает .deployed-commit после публичной проверки.
- Проверки: 44 Python-теста; Node — последовательность/coalescing, раздельные версии, 409, network retry, account/document drafts, late ack и storage failure. WebKit/Firefox с двумя настоящими локальными серверами СФЕРА/MMTable: задержанный A/B/C, настоящий 409 без reload/потери текста, восстановление после reload, копия без изменения оригинала, сохранение перед снятием lock, offline/retry; standalone; копия при недоступном localStorage. Снимок уведомления просмотрен. Chrome не использовался.
- Production: mmtable и knowledge-base active; local/public MMTable / и /api/me HTTP 200; Sfera /api/health ok:true. Серверные и публичные app.js/document-save.js/index.html/styles.css совпали с коммитом; установленный SHA подтверждён. Node-проверки повторены на скачанном production document-save.js. Пользовательские production-документы и схема БД не менялись.
- Версии: app.js, document-save.js, styles.css `20261030-safe-save-v1`. Чистая копия: `/private/tmp/mmtable-safe-save-20261030`; сторонние изменения исходного рабочего дерева сохранены.


## 2026-10-29 — spawn: сторона связи и клик по «+» поверх соединителя

**Commit:** `09297ea` — Fix mindmap spawn link side and Option+ hit-testing on connectors.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-184243-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40933358081](https://github.com/skitoand/mmtables/actions/runs/40933358081)
**Статус:** OK

### Что сделано

- При продолжении стека MindMap стрелка использует сторону существующих детей (не сторону нажатого «+»).
- В Option-режиме `conn-hit-line` не перехватывает клики — правый «+» снова создаёт фигуру.
- Cache-buster: `app.js` / `styles.css` `?v=20261029-spawn-link-v1`.

### Проверка

- [x] Actions success на `09297ea`.
- [x] SHA256 `app.js` / `index.html` / `styles.css` локально = сервер.
- [x] Публичный URL отдаёт `spawn-link-v1`.

## 2026-10-29 — выбор документа без прыжка + плюсики стадий BP

**Commit:** `3c346e8` — Fix file browser selection jump and hide BP stage mid-handles over plus buttons.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-101743-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40856400976](https://github.com/skitoand/mmtables/actions/runs/40856400976)
**Статус:** OK

### Что сделано

- В «Открыть документ» клик только выделяет строку на месте (без пересборки списка и сдвига скролла); двойной клик открывает.
- На стадиях BP mid-edge resize grips скрыты — больше не перекрывают красные «+».
- Cache-buster: `app.js` / `styles.css` `?v=20261029-bp-plus-v1`.

### Проверка

- [x] Actions success на `3c346e8`.
- [x] SHA256 `app.js` / `index.html` / `styles.css` локально = сервер.
- [x] Публичный URL отдаёт `bp-plus-v1`.

## 2026-10-29 — spawn по соседним отступам + Sfera title без bump version

**Commit:** `7ba0126` — Preserve mindmap sibling spacing on spawn and stop Sfera title sync from bumping canvas version.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-100554-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40854799297](https://github.com/skitoand/mmtables/actions/runs/40854799297)
**Статус:** OK

### Что сделано

- Option+ дочерние фигуры повторяют выравнивание и зазор последней пары соседей; полный relayout только для первого ребёнка и «Вид схемы».
- Inbound sync названия из Сферы обновляет только `name`, не трогает `user_documents.updated_at` (optimistic lock canvas).
- Cache-buster: `app.js?v=20261029-sibling-spawn-v1`.

### Проверка

- [x] Actions success на `7ba0126`.
- [x] SHA256 `app.js` / `index.html` / `sfera_sync.py` локально = сервер.
- [x] Публичный URL отдаёт `sibling-spawn-v1`; unittest `test_document_title_sync_does_not_bump_canvas_updated_at` OK.

## 2026-10-29 — мультивыделение стрелок и меню «Маршрут»

**Commit:** `660e2a6` — Fix multi-select connector formatting and route menu fit.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-095134-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40852909104](https://github.com/skitoand/mmtables/actions/runs/40852909104)
**Статус:** OK

### Что сделано

- При выделении нескольких стрелок (рамка или Shift/⌘/Ctrl+клик) панель «Формат» открывается в режиме соединителей; стиль применяется ко всем выбранным.
- На всех выделенных стрелках видны точки начала/конца.
- Меню «Маршрут» / формы стрелок не обрезается при минимальной ширине панели (сетка 2×2).
- Cache-buster: `app.js?v=20261029-multi-conn-fmt-v1`, `styles.css?v=20261029-route-menu-fit-v1`.

### Проверка

- [x] Actions success на `660e2a6`.
- [x] SHA256 `app.js` / `index.html` / `styles.css` локально = сервер.
- [x] Публичный URL отдаёт `multi-conn-fmt-v1` / `route-menu-fit-v1`; на проде есть `getActiveConnectorSelection` / `toggleConnectorMultiSelection` / `fp-conn-route-menu`.

## 2026-10-29 — плавный изгиб соединителей MindMap

**Commit:** `2d3c14a` — Add smooth curve connector route as mindmap default.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-093550-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40850865569](https://github.com/skitoand/mmtables/actions/runs/40850865569)
**Статус:** OK

### Что сделано

- В «Маршрут» добавлен «Плавный изгиб» (cubic bezier) с перпендикулярным подходом к якорям.
- Ортогональный маршрут строит Z-локоть: последний участок горизонтальный/вертикальный, стрелки не торчат вбок.
- MindMap и новые соединители по умолчанию используют `curve`.
- Cache-buster: `app.js?v=20261029-conn-curve-v1`.

### Проверка

- [x] Actions success на `2d3c14a`.
- [x] SHA256 `app.js` / `index.html` локально = сервер.
- [x] Публичный URL отдаёт `20261029-conn-curve-v1`; на проде есть `isCurveRouteStyle` / `buildCurveControlPoints`.

## 2026-10-29 — Option+ MindMap spawn и переключение вида схемы

**Commit:** `8417eed` — Add Option+ mindmap spawn and subtree layout switcher.
**Бэкап:** `mmtable-PROD-BACKUP-20261029-083332-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #40842982863](https://github.com/skitoand/mmtables/actions/runs/40842982863)
**Статус:** OK

### Что сделано

- При Option на обычной фигуре появляются круглые `+`; клик создаёт такую же фигуру со связью MindMap.
- В «Формат → Положение» для узла с потомками — кнопка «Вид схемы»; перестраивает выбранный узел и его поддерево, не родителей.
- Cache-buster: `app.js?v=20261029-mindmap-layout-v1`, `styles.css?v=20261029-mindmap-layout-v1`.

### Проверка

- [x] Actions success на commit `8417eed`.
- [x] SHA256 `app.js` / `styles.css` / `index.html` / `draw-tools.js` локально = `/opt/apps/mmtable` = публичный URL.
- [x] На проде есть `spawnLinkedShapeFromAnchor`, `MINDMAP_LAYOUTS`, `option-spawn-mode`, `fpMindMapLayoutBtn`; Sfera-код сохранён.
- [x] Публичный `index.html` отдаёт `20261029-mindmap-layout-v1`.

## 2026-10-29 — «СФЕРА + MMTable», редактирование таблиц внутри СФЕРЫ

- СФЕРА commit: `4c94522ba40caa6a0ced86faebee8f14cf821d7a`, ветка `codex/mmtable-embedded-editor`; Actions https://github.com/skitoand/knowledge-base/actions/runs/40833312999 — success.
- MMTable commit: `a92b041a11a3a414cbc3f2fbd9759f53392fcb05`, main; Actions https://github.com/skitoand/mmtables/actions/runs/40832893346 — success.
- Документ автоматически открывается в рабочей области СФЕРЫ. Редактор с инструментами и автосохранением сохраняет iframe при перерисовке оболочки; при уходе/выходе удаляется. Доступны полный экран, обновление и дополнительная новая вкладка. Встроенный MMTable скрывает операции перехода к другим документам и профиль, сохраняет инструменты и переключение просмотр/редактирование.
- Вход — существующий 90-секундный одноразовый билет, привязанный к документу и пользователю. При обмене заново проверяются организация, связь и актуальные права; reader не повышается до editor. Восстановлены document-open/session backchannel endpoints в production-ветке СФЕРЫ. Исправлен неверный audience в MMTable: mmtable-open проверяется отдельно от обычной SSO-сессии. Только специальные document embed routes разрешают frame-ancestors self и https://sfera.crystalsystems.ru; обычные страницы сохраняют X-Frame-Options SAMEORIGIN.
- Локально: WebKit/Firefox с настоящими обоими серверами — вход, точный документ, без popup, кнопка редактирования, создание таблицы, ввод ячейки, автосохранение, повторное открытие, сохранение iframe при перерисовке, очистка. Проверки прав/подписи/повторных билетов/SSO прошли; HTML/RTF в обоих браузерах и две существующие Node-проверки прошли. Синтаксис JS/Python/Bash и diff-check успешны. Chrome не запускался.
- Production WebKit: отдельный тестовый аккаунт, временный раздел/документ, реальный signed bridge, вход в iframe, редактирование ячейки, сохранение через API и повторное открытие со значением — успешно. При первом прогоне проверка чтения DOM после reload выполнялась до окончания загрузки; ожидание готовности таблицы исправлено и сценарий прошёл повторно. Тестовые пользователи/документы/сессии удалены в обеих базах; пользовательские документы не менялись. Снимок просмотрен.
- Production: оба systemd service active; СФЕРА local/public /api/health HTTP 200 ok:true; MMTable local/public /api/me HTTP 200, главная HTTP 200. Публичные JS/CSS/index обоих сервисов и серверные Python совпали с коммитами по контрольным суммам. СФЕРА JS146/CSS136/app102; MMTable app/CSS 20261029-sfera-embed-v1.
- Backup СФЕРЫ: `/opt/apps/backups/knowledge-base-PROD-BACKUP-20261029-070640-before-deploy.tar.gz`. Backup MMTable: `/opt/apps/backups/mmtable-PROD-BACKUP-20261029-070244-before-deploy.tar.gz`.
- Чистые копии: `/private/tmp/sfera-html-preview-20261029` и `/private/tmp/mmtable-sfera-embed-20261029`; сторонние изменения исходных рабочих деревьев сохранены.


Прод: https://mmtable.crystalsystems.ru  
Сервер: `95.163.226.145` (`/opt/apps/mmtable`)  
Бэкапы: `/opt/apps/backups/`

Формат записи: дата → commit → бэкап → что выкатили → проверка → GitHub Actions (если через CI).

После каждого деплоя на прод сюда добавляется новая запись (вручную или агентом Cursor).

## 2026-10-05 — множественное выделение браузерных окон

**Commit:** `c06d1c6` — Fix multi-select for browser windows.
**Бэкап:** `mmtable-PROD-BACKUP-20261005-121321-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #37308019087](https://github.com/skitoand/mmtables/actions/runs/37308019087)
**Статус:** OK

### Что сделано

- Окна с веб-страницами (`sheet-window`) теперь попадают в рамочное множественное выделение вместе с фигурами.
- Выбранные браузерные окна получают общую рамку и перемещаются вместе с остальными выбранными объектами.
- Обновлены cache-buster версии `app.js` и `styles.css`.

### Проверка

- [x] `node --check app.js` и `git diff --check` прошли.
- [x] GitHub Actions завершился успешно.
- [x] Публичный URL отдаёт `app.js?v=20261005-multi-select-browser-windows-v1` и `styles.css?v=20261005-multi-select-browser-windows-v1`.
- [x] Серверный бэкап создан перед выкладкой.

## 2026-10-05 — соединители для изображений

**Commit:** `f421042` — Fix connectors for image objects.
**Бэкап:** `mmtable-PROD-BACKUP-20261005-085548-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #37286703962](https://github.com/skitoand/mmtables/actions/runs/37286703962)
**Статус:** OK

### Что сделано

- Для картинок исправлено отображение синих стрелок соединителей при удержании Ctrl.
- Контейнер картинки больше не обрезает элементы соединения за границами объекта.
- Обновлены cache-buster версии `app.js` и `styles.css`.

### Проверка

- [x] `node --check app.js` и `git diff --check` прошли.
- [x] Публичный URL отдаёт `app.js?v=20261005-image-connectors-v1` и `styles.css?v=20261005-image-connectors-v1`.
- [x] Серверный бэкап создан перед выкладкой.

## 2026-10-05 — браузерные окна внутри фреймов

**Commit:** `069ba0d` — Include browser windows in frames.
**Бэкап:** `mmtable-PROD-BACKUP-20261005-095133-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #37292780256](https://github.com/skitoand/mmtables/actions/runs/37292780256)
**Статус:** OK

### Что сделано

- Браузерные окна (`sheet-window`) теперь участвуют в расчёте содержимого фрейма.
- При перемещении фрейма окна перемещаются вместе с остальными объектами.
- При создании и сохранении документа принадлежность окна фрейму сохраняется через `frameId`.
- Обновлены cache-buster версии `app.js` и `styles.css`.

### Проверка

- [x] `node --check app.js` и `git diff --check` прошли.
- [x] GitHub Actions завершился успешно.
- [x] Публичный URL отдаёт `app.js?v=20261005-frame-browser-windows-v1` и `styles.css?v=20261005-frame-browser-windows-v1`.
- [x] Серверный бэкап создан перед выкладкой.

## 2026-09-14 — вход через Сферу

**Commit:** `68cacf3c0cc8834042584e88ec144f7526253034` — Deploy MMTable SSO module.
**Деплой:** GitHub Actions [Deploy Production #34827034372](https://github.com/skitoand/mmtables/actions/runs/34827034372)
**Статус:** OK

### Что сделано

- MMTable запускает авторизацию в Сфере и принимает только проверенный server-side callback.
- Сессия пользователя обновляет имя и роли из Сферы на каждом запросе.
- При отзыве всех организаций Сферой сессия MMTable завершается на следующем запросе.

### Проверка

- [x] 28 локальных тестов прошли.
- [x] Изолированный SSO-flow и отзыв доступа прошли.
- [x] Deploy Production #34827034372 success; signed production session вернул текущую роль.

## 2026-09-14 — документы Сферы и защищённый bridge

**Commit:** `ebd1f1990b70874622ccb51da99910b1a83effa6` — Connect MMTable to Sfera organization documents.
**Бэкап:** `mmtable-PROD-BACKUP-20260914-073652-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #34818667327](https://github.com/skitoand/mmtables/actions/runs/34818667327)
**Статус:** OK

### Что сделано

- В меню «Файл» добавлено «Открыть из Сферы» с выбором организации, папки и связанного документа MMTable.
- Добавлен HMAC-protected bridge создания документов из Сферы и проверка прав перед открытием.
- Обновлены cache-buster для `app.js` и `styles.css`.

### Проверка

- [x] 27 локальных тестов прошли.
- [x] Deploy Production #34818667327 success.
- [x] `mmtable.service` active и `https://mmtable.crystalsystems.ru/` вернул `200 OK`.
- [x] Endpoint bridge без подписи ответил `401`; signed catalog Сферы ответил успешно.

## 2026-09-13 — исправление сохранения и форматирования рисования

**Commit:** `6a49700` — Исправить сохранение и форматирование рисования.  
**Бэкап:** `mmtable-PROD-BACKUP-20260913-165536-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #34770031410](https://github.com/skitoand/mmtables/actions/runs/34770031410)  
**Статус:** OK

### Что сделано
- Для выбранного объекта рисования включается «Линия» и показываются его реальные цвет и толщина.
- Изменения форматирования применяются к объекту и сохраняются.
- Исправлено восстановление штриха после обновления страницы или открытия документа.

### Проверка
- [x] `node --check app.js` и `node --check draw-tools.js` прошли.
- [x] Deploy Production #34770031410 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.

## 2026-09-13 — настройки цвета и толщины рисования

**Commit:** `b241601` — Связать рисование с настройками линии.  
**Бэкап:** `mmtable-PROD-BACKUP-20260913-164533-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #34769536715](https://github.com/skitoand/mmtables/actions/runs/34769536715)  
**Статус:** OK

### Что сделано
- Новые штрихи используют цвет и толщину из настроек «Линия» в панели форматирования.
- Цвет и толщина уже созданных объектов рисования изменяются через ту же панель.
- Обновлён cache-buster `draw-tools.js`.

### Проверка
- [x] `node --check app.js` и `node --check draw-tools.js` прошли.
- [x] Deploy Production #34769536715 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.

---

## 2026-09-02 — трапеция до прямоугольника

**Commit:** `a179db3` — Allow trapezoid depth to reach zero.  
**Бэкап:** `mmtable-PROD-BACKUP-20260902-062054-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #33598431230](https://github.com/skitoand/mmtables/actions/runs/33598431230)  
**Статус:** OK

### Что сделано
- Минимальная глубина наклона трапеции снижена с 6% до 0%.
- Значение `0` корректно сохраняется и восстанавливается, не заменяясь стандартным наклоном.
- В крайнем левом положении жёлтого маркера трапеция становится прямоугольником.
- Обновлён cache-buster `app.js`.

### Проверка
- [x] `node --check app.js` прошёл.
- [x] 25 unit-тестов прошли.
- [x] Deploy Production #33598431230 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.
- [x] На проде отдаётся `app.js?v=20260902-trapezoid-depth-zero-v2`.

## 2026-09-02 — явные названия месяцев на графиках Bitrix24

**Commits:** `a74a511` — Clarify Bitrix chart month labels; `33feb7c` — Make production SQLite backups consistent.  
**Бэкап:** `mmtable-PROD-BACKUP-20260902-060928-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #33597632515](https://github.com/skitoand/mmtables/actions/runs/33597632515)  
**Статус:** OK

### Что сделано
- Подписи оси дат изменены с цифровых (`17.08`) на явные русские (`17 авг`).
- По сырым данным Bitrix подтверждено: сделка `577204` имеет переход в `C82:NEW` от 21.08.2026 и входит в точку `2` за неделю 17–23 августа.
- Деплой теперь создаёт согласованную копию активной SQLite базы через SQLite backup API, а не читает изменяющийся `workspace.db` напрямую через `tar`.

### Проверка
- [x] `node --check bitrix-chart.js` прошёл.
- [x] 25 unit-тестов прошли.
- [x] Deploy Production #33597632515 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.
- [x] На проде отдаётся `bitrix-chart.js?v=20260902-readable-date-axis-v2`.

## 2026-09-02 — полная временная шкала графиков Bitrix24

**Commit:** `151b770` — Fix Bitrix chart date ranges.  
**Бэкап:** `mmtable-PROD-BACKUP-20260902-055435-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #33596499984](https://github.com/skitoand/mmtables/actions/runs/33596499984)  
**Статус:** OK (успешный retry после конфликта чтения активного `workspace.db` при первом запуске)

### Что сделано
- Графики Bitrix24 теперь строят все дни, недели или месяцы выбранного периода, включая пустые интервалы с нулевыми значениями.
- Внешний фильтр дат корректно сохраняет неполную первую неделю/месяц, если они пересекают диапазон.
- Обновлён cache-buster `bitrix-chart.js`.

### Проверка
- [x] `node --check bitrix-chart.js` прошёл.
- [x] 25 unit-тестов прошли, включая 3 новых теста временной шкалы.
- [x] Deploy Production #33596499984 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.
- [x] На проде отдаётся `bitrix-chart.js?v=20260902-complete-date-axis-v1`.
- [x] Для графика `shape_1` документа `36d1daf8f3a9`, лист `2`, прод сформировал 14 недель от `2026-W23` до `2026-W36` с суммарным значением 9.

## 2026-09-02 — строгий режим просмотра

**Commit:** `9875b15` — Fix strict read-only document mode.  
**Бэкап:** `mmtable-PROD-BACKUP-20260902-054208-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #33595733020](https://github.com/skitoand/mmtables/actions/runs/33595733020)  
**Статус:** OK

### Что сделано
- В режиме просмотра заблокировано редактирование текста фигур и заголовков таблиц.
- Панель объектов в просмотре скрывает все инструменты и оставляет только переключатели «карандаш / глаз».
- Перед возвратом в редактирование после получения edit-lock загружается свежая версия с сервера; до завершения синхронизации редактирование запрещено.
- Обновлён cache-buster `app.js`.

### Проверка
- [x] `node --check app.js` прошёл.
- [x] 22 unit-теста прошли.
- [x] Deploy Production #33595733020 success.
- [x] `https://mmtable.crystalsystems.ru/` вернул `200 OK`.
- [x] На проде отдаётся `app.js?v=20260902-strict-view-mode-v1`.

## 2026-08-31 — инструменты автоматизаций и полный MCP бизнес-процессов

**Commit:** `3fdd7ca` — Add configurable automation tools and complete BP MCP access.  
**Бэкап:** `mmtable-PROD-BACKUP-20260831-162032-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #33413541358](https://github.com/skitoand/mmtables/actions/runs/33413541358)  
**Статус:** OK

### Что сделано
- В автоматизацию добавлено поле «Инструмент»: ИИ-агент, робот, Битрикс24 и пользовательские варианты.
- Добавлен выбор цвета; цвет инструмента применяется к карточке автоматизации.
- MCP возвращает полные поля задач и автоматизаций, цвета стадий, порядок и видимость секций.
- Добавлен `update_business_process`; перестановка стадий сохраняет привязку задач и автоматизаций.
- MCP поднят до версии `1.3.0`; обновлён REST API и контрактные тесты.

### Проверка
- [x] 22 unit-теста прошли.
- [x] `node --check app.js` прошёл.
- [x] Deploy Production #33413541358 success.
- [x] Gunicorn и `https://mmtable.crystalsystems.ru/` вернули `200 OK`.
- [x] На проде присутствуют `BP_AUTOMATION_DEFAULT_TOOLS` и новый cache-buster.
- [x] `/mcp` корректно требует Bearer/OAuth со scope `docs:read docs:write`.

---

## 2026-08-13 — создание листа через доступный MCP-коннектор

**Commit:** `b609623` — Allow creating a sheet with the first MCP shape.  
**Бэкап:** `mmtable-PROD-BACKUP-20260813-120013-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #31698008779](https://github.com/skitoand/mmtables/actions/runs/31698008779)  
**Статус:** OK

### Что сделано
- `create_shape` получил атомарный параметр `createSheetName`: создаёт новый лист и первую фигуру одной MCP-операцией.
- Это даёт возможность создавать листы даже через коннектор, который пока не публикует отдельную команду `create_sheet`.

### Проверка
- [x] 20 unit-тестов прошли.
- [x] Deploy Production #31698008779 success.
- [x] В документе `f4bddf3c1cba` через MCP создан лис `Планерка`.

---

## 2026-08-13 — полные тексты фигур в MCP

**Commit:** `c1406e7` — Return full shape text from MCP.  
**Бэкап:** `mmtable-PROD-BACKUP-20260813-113500-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #31696129639](https://github.com/skitoand/mmtables/actions/runs/31696129639)  
**Статус:** OK

### Что сделано
- `describe_sheet` больше не обрезает `text` и `frameName` фигур до 120 символов.
- Добавлен регрессионный тест на возврат длинного текста без потерь.

### Проверка
- [x] 8 unit-тестов `tests.test_layout_engine` прошли.
- [x] Deploy Production #31696129639 success.
- [x] MCP вернул полные тексты блоков документа `f4bddf3c1cba`.

---

## 2026-08-13 — отображение стиля линии соединителя

**Commit:** `34e0312` — fix: render dotted connector lines.
**Бэкап:** `mmtable-PROD-BACKUP-20260813-112632-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #31695504722](https://github.com/skitoand/mmtables/actions/runs/31695504722)
**Статус:** OK

### Что сделано
- Выбранный в панели формата частый точечный пунктир теперь передаёт в SVG шаблон `stroke-dasharray`, а не нулевое значение сплошной линии
- Сплошная, пунктирная и точечная линии используют единую функцию расчёта штрихов с учётом толщины
- Cache-buster: `app.js?v=20260813-connector-line-style-v1`

### Проверка
- [x] `node --check app.js`
- [x] 19 unit-тестов прошли
- [x] Шаблоны линий: `solid = 0`, `dashed = 8 6`, `dotted = 1 5`
- [x] Deploy Production #31695504722 success
- [x] `mmtable.service` active, публичный URL вернул 200
- [x] Контрольные суммы продовых `app.js` и `index.html` совпадают с commit `34e0312`

## 2026-08-13 — сохранение выбранной точки выхода соединителя

**Commit:** `e2f587d` — fix: preserve connector source anchor.
**Бэкап:** `mmtable-PROD-BACKUP-20260813-105637-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #31693317905](https://github.com/skitoand/mmtables/actions/runs/31693317905)
**Статус:** OK

### Что сделано
- Соединитель сохраняет сторону фигуры, с маркера которой пользователь начал протягивание
- Нижний маркер создаёт привязку `s`, верхний — `n`, левый — `w`, правый — `e`
- После отпускания маршрутизатор больше не переносит начало соединителя с выбранной стороны на другую
- Cache-buster: `app.js?v=20260813-connector-source-anchor-v1`

### Проверка
- [x] Deploy Production #31693317905 success
- [x] `mmtable.service` active, публичный URL вернул 200
- [x] Контрольные суммы продовых `app.js` и `index.html` совпадают с commit `e2f587d`
- [x] На проде cache-buster `20260813-connector-source-anchor-v1` и исправленный код стартового якоря

---

## 2026-08-13 — редактируемые поля текста на стрелке

**Commit:** `8fb7bed` — feat: configure connector label padding.
**Бэкап:** `mmtable-PROD-BACKUP-20260813-101747-before-deploy.tar.gz`
**Деплой:** GitHub Actions [Deploy Production #31690445225](https://github.com/skitoand/mmtables/actions/runs/31690445225)
**Статус:** OK

### Что сделано
- Поля «Сверху», «Слева», «Внизу», «Справа» и «Общие» регулируют расстояние линии стрелки до её подписи
- Отступы сохраняются отдельно для каждой стрелки в `labelStyle`
- Разрыв линии учитывает направление горизонтального, вертикального или наклонного участка соединителя
- Cache-buster: `app.js?v=20260813-connector-label-padding-v1`, `styles.css?v=20260813-connector-label-padding-v1`

### Проверка
- [x] Deploy Production #31690445225 success
- [x] `mmtable.service` active, внутренний и публичный URL вернули 200
- [x] Контрольные суммы продовых `index.html`, `app.js`, `styles.css` совпадают с commit `8fb7bed`
- [x] На проде cache-buster `20260813-connector-label-padding-v1`

---

## 2026-08-10 — sheet reorder: drag только за grip

**Commit:** `3779bb8` — fix: limit sheet reorder drag to the grip handle.  
**Бэкап:** `mmtable-PROD-BACKUP-20260810-091224-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #31373498086](https://github.com/skitoand/mmtables/actions/runs/31373498086)  
**Статус:** OK

### Что сделано
- Перетаскивание листа только за ручку `⋮⋮` слева
- Клик по названию снова переключает лист
- Cache-buster: `app.js?v=20260810-sheet-grip-click-v1`, `styles.css?v=20260810-sheet-grip-click-v1`

### Проверка
- [x] Deploy Production #31373498086 success
- [x] На проде cache-buster `20260810-sheet-grip-click-v1` и `bindSheetItemDrag(grip`

---

## 2026-08-10 — развёрнутая задача БП поверх элементов стола

**Commit:** `ee6dcaf` — fix: raise expanded BP task cards above other desktop shapes.  
**Бэкап:** `mmtable-PROD-BACKUP-20260810-090655-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #31373076690](https://github.com/skitoand/mmtables/actions/runs/31373076690)  
**Статус:** OK

### Что сделано
- При разворачивании карточки задачи БП она поднимается поверх остальных фигур и коннекторов на рабочем столе
- Уже развёрнутые задачи при загрузке документа также поднимаются наверх
- Cache-buster: `app.js?v=20260810-bp-task-expand-z`

### Откат
```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260810-090655-before-deploy.tar.gz
systemctl restart mmtable.service || true
```

### Проверка
- [x] Deploy Production #31373076690 success
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200
- [x] На проде cache-buster `20260810-bp-task-expand-z`

---

## 2026-08-10 — drag-and-drop порядок листов

**Commit:** `e289a8d` — feat: drag-and-drop reorder sheets in the sheet switcher.  
**Бэкап:** `mmtable-PROD-BACKUP-20260810-080554-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #31368569259](https://github.com/skitoand/mmtables/actions/runs/31368569259)  
**Статус:** OK

### Что сделано
- В списке листов можно зажать и перетащить лист на нужное место
- Порядок сохраняется в `sheets[]` документа (больше не форсируется сортировка по `id`)
- Новые листы добавляются в конец списка
- Cache-buster: `app.js?v=20260810-sheet-reorder`, `styles.css?v=20260810-sheet-reorder`

### Откат
```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260810-080554-before-deploy.tar.gz
systemctl restart mmtable.service || true
```

### Проверка
- [x] Deploy Production #31368569259 success
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200
- [x] На проде cache-buster `20260810-sheet-reorder` и `moveDocumentSheet` / `bindSheetItemDrag`

---

## 2026-08-03 — exclusive edit lock + режимы Открыть/Редактировать

**Commit:** `9f9764f` — feat: exclusive edit lock with open/view mode toggle  
**Бэкап:** `mmtable-PROD-BACKUP-20260803-162223-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30831839792](https://github.com/skitoand/mmtables/actions/runs/30831839792)  
**Статус:** OK

### Что сделано
- Убрана блокирующая модалка «Конфликт сохранения»; вместо неё exclusive edit lock на вкладку/сессию (TTL ~120 с)
- В файловом браузере: **Открыть** = просмотр, **Редактировать** = edit; deep-link по умолчанию view
- Переключатель карандаш/глаз в панели объектов; краткая плашка справа вверху (режим или «Документ редактирует …»)
- Сохранение на сервер требует свой edit lock (`sessionId`)
- Cache-buster: `app.js?v=20260803-open-mode-fix-v7`, `styles.css?v=20260803-open-mode-fix-v7`

### Откат
```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260803-162223-before-deploy.tar.gz
systemctl restart mmtable.service || true
```

### Проверка
- [x] Deploy Production #30831839792 success
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200
- [x] На проде cache-buster `20260803-open-mode-fix-v7`

---

## 2026-07-30 — перехват wheel над окном (catcher overlay)

**Commit:** `1987449` — fix: capture wheel over embedded windows with a catcher overlay.  
**Бэкап:** `mmtable-PROD-BACKUP-20260730-084139-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30527687121](https://github.com/skitoand/mmtables/actions/runs/30527687121)  
**Статус:** OK

### Что сделано
- Поверх iframe — `sheet-frame-wheel-catcher`: скролл/pinch по умолчанию меняет `pageScale` внутри окна, не zoom стола
- Двойной клик по окну — режим работы с таблицей (скролл внутри Sheets); Esc / уход курсора — выход
- Hit-test по bounding rect + блокировка Safari gesture
- Cache-buster: `app.js?v=20260730-window-wheel-catcher`

### Проверка
- [x] Deploy Production #30527687121 success

---

## 2026-07-30 — wheel/pinch внутри окна не зумит рабочий стол

**Commit:** `e397dd8` — fix: keep wheel zoom inside embedded windows.  
**Бэкап:** `mmtable-PROD-BACKUP-20260730-082011-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30526277225](https://github.com/skitoand/mmtables/actions/runs/30526277225)  
**Статус:** OK

### Что сделано
- Скролл/pinch над содержимым окна больше не меняет zoom всего рабочего стола
- Ctrl/Alt/pinch над окном меняет `pageScale` самой страницы в окне
- Overscroll chaining из iframe не пан/зумит canvas
- Cache-buster: `app.js?v=20260730-window-wheel-scale`

### Проверка
- [x] Deploy Production #30526277225 success
- [x] На проде cache-buster `20260730-window-wheel-scale` и `adjustSheetWindowPageScaleFromWheel`

---

## 2026-07-30 — масштаб страницы в окне: угол vs середина

**Commit:** `3d8d1bd` — feat: scale embedded window pages on corner resize.  
**Бэкап:** `mmtable-PROD-BACKUP-20260730-080428-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30525211279](https://github.com/skitoand/mmtables/actions/runs/30525211279)  
**Статус:** OK

### Что сделано
- Угловые хендлы окна меняют `pageScale` содержимого iframe (страница крупнее/мельче, пропорции сохраняются)
- Средние хендлы (лево/право/верх/низ) расширяют viewport без смены масштаба — видно больше/меньше
- `pageScale` сохраняется в документе; iframe обёрнут в `.sheet-frame-viewport`
- Cache-buster: `app.js?v=20260730-window-page-scale`, `styles.css?v=20260730-window-page-scale`

### Проверка
- [x] Deploy Production #30525211279 success
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200
- [x] На проде cache-buster `20260730-window-page-scale`, есть `sheet-frame-viewport` и `applySheetWindowHandleResize`

---

## 2026-07-29 — копирование/дублирование задач BP + safe-collab UI

**Commit:** `137c116` — fix: allow copy/duplicate of BP tasks without cloning the whole process.  
**Бэкап:** `mmtable-PROD-BACKUP-20260729-142835-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30461034269](https://github.com/skitoand/mmtables/actions/runs/30461034269)  
**Статус:** OK

### Что сделано
- `⌘D` / `⌘C`→`⌘V` на задаче (или автоматизации) BP больше не клонируют весь процесс — копируется только выбранный элемент в ту же стадию.
- Докатили pending UI совместного сохранения: presence-баннер и модалку конфликта сохранения.
- Cache-buster: `app.js?v=20260729-bp-task-copy`, `styles.css?v=20260729-bp-task-copy`.

### Проверка
- [x] Deploy Production #30461034269 success
- [x] gunicorn healthcheck 200
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200
- [x] На проде cache-buster `20260729-bp-task-copy`

---

## 2026-07-28 — регулируемая перевёрнутая трапеция

**Commit:** `8e717bd` — feat: add adjustable inverted trapezoid shape.  
**Бэкап:** `mmtable-PROD-BACKUP-20260728-082044-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #30342000832](https://github.com/skitoand/mmtables/actions/runs/30342000832)  
**Статус:** OK

### Что сделано
- В палитре фигур скруглённый прямоугольник заменён перевёрнутой трапецией.
- Жёлтая точка на нижней грани меняет наклон её боковых сторон.
- Обновлён cache-buster: `app.js?v=20260728-trapezoid`.

### Проверка
- [x] Deploy Production #30342000832 success
- [x] gunicorn healthcheck 200
- [x] Публичный URL `https://mmtable.crystalsystems.ru/` вернул 200

---

## 2026-07-22 — optimistic lock против затирания двумя сессиями

**Commit:** `80c1f21` — Add optimistic locking so stale tabs cannot overwrite newer docs.  
**Деплой:** GitHub Actions [Deploy Production #29928736254](https://github.com/skitoand/mmtables/actions/runs/29928736254)  
**Статус:** OK

### Что сделано
- Сохранение требует `baseUpdatedAt`; устаревшая вкладка получает 409 conflict
- Снимок: `Электрик 1 (снимок 2026-07-22 13-17 до конфликта)` → https://mmtable.crystalsystems.ru/d/019f8a35deea

---

## 2026-07-22 — объединение ячеек таблицы

**Commit:** `2b50907` — Add table cell merge and unmerge controls.  
**Бэкап:** `mmtable-PROD-BACKUP-20260722-130120-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29922065941](https://github.com/skitoand/mmtables/actions/runs/29922065941)  
**Статус:** OK

### Что сделано
- Кнопки «Объединить» / «Разъединить» в панели Формат → Положение → Таблица
- Объединение прямоугольного выделения ячеек (`rowSpan` / `colSpan`)
- Сохранение merge в документе; корректный рендер и выделение через объединённые ячейки
- Cache-buster: `app.js?v=20260722-merge-cells`

### Проверка
- [x] Deploy Production #29922065941 success
- [x] gunicorn healthcheck 200
- [x] На сервере есть `mergeSelectedCells` / `fpMergeCells`, cache-buster `20260722-merge-cells`

---

## 2026-07-22 — защита от затирания пустым layout + копии ДЕИ 1С:УНФ

**Commit:** `7a694ad` — Reject empty-sheet autosaves that wipe documents.  
**Деплой:** GitHub Actions [Deploy Production #29913052467](https://github.com/skitoand/mmtables/actions/runs/29913052467)  
**Статус:** pending/OK

### Что сделано
- Клиент не сохраняет документ, если в памяти 0 листов
- `/api/layout` отклоняет `sheets: []` и near-empty overwrite большого документа
- Восстановлены **копии** (оригиналы не перезаписывались):
  - `ДЕИ 1С:УНФ (копия 22.07.2026 08:12)` — полная (~499 КБ, 4 листа)
  - `ДЕИ 1С:УНФ (копия 21.07.2026)` — более ранняя
  - также копия затёртого `Электрик 1 (бэкап 18.07.2026)`

### Причина потери
Автосохранение могло записать payload `{"schemaVersion":3,"activeSheetId":1,"sheets":[]}` поверх живого документа (гонка при открытии/смене файла, пока `documentSheetsState` ещё пустой).

---

## 2026-07-22 — фикс выпадающего списка при добавлении пользователя в Доступ

**Commit:** `47649b9` — Fix share-user suggestions disappearing across the input gap.  
**Бэкап:** `mmtable-PROD-BACKUP-20260722-095421-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29909817028](https://github.com/skitoand/mmtables/actions/runs/29909817028)  
**Статус:** OK

### Что сделано
- Убран разрыв между полем e-mail и списком подсказок
- Список больше не закрывается при движении курсора к варианту
- Cache-buster: `20260722-share-suggest-v2`

---

## 2026-07-22 — защита от перетирания документов + восстановление «Электрик 1»

**Commit:** `2462483` — Prevent autosave from writing one document into another.  
**Бэкап:** `mmtable-PROD-BACKUP-20260722-083727-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29904711504](https://github.com/skitoand/mmtables/actions/runs/29904711504)  
**Статус:** OK

### Что сделано
- Перед сменой документа: сброс отложенного autosave + сохранение текущего файла
- Persist пишет только в `documentId`, зафиксированный в момент сборки layout
- API `/api/layout` больше не падает обратно на session `active_document_id` без явного id
- Восстановлены документы:
  - `Электрик 1 (бэкап 18.07.2026)` ← снимок с утра 21.07
  - `Электрик 1` ← последняя чистая версия 18.07
  - копия `Электрик 1 (восстановлен 22.07.2026)`
- Повреждённые снимки сохранены отдельно для разбора

### Проверка
- [x] Deploy Production #29904711504 success
- [x] Восстановленные документы без маркеров «1С Розница»

---

## 2026-07-22 — фикс переименования листа по двойному клику

**Commit:** `771e75b` — Fix sheet rename by double-click after list collapse.  
**Бэкап:** `mmtable-PROD-BACKUP-20260722-082153-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29903690153](https://github.com/skitoand/mmtables/actions/runs/29903690153)  
**Статус:** OK

### Что сделано
- Двойной клик по названию листа снова открывает переименование
- Одиночный клик по-прежнему переключает лист / сворачивает список (с небольшой задержкой)
- Cache-buster: `app.js?v=20260722-sheet-rename`, `styles.css?v=20260722-sheet-rename`

### Проверка
- [x] Deploy Production #29903690153 success
- [x] HTTP 200 на https://mmtable.crystalsystems.ru/

---

## 2026-07-21 — перетаскивание столбцов таблицы

**Commit:** `f44b4b7` — Add drag-and-drop reordering for table columns.  
**Бэкап:** `mmtable-PROD-BACKUP-20260721-133900-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29835393160](https://github.com/skitoand/mmtables/actions/runs/29835393160)  
**Статус:** OK

### Что сделано
- Drag столбцов за верхнюю ручку (как у строк)
- Контекстное меню «Переместить влево/вправо»
- Кнопки `← Столбец` / `→ Столбец` в панели формата
- Cache-buster: `app.js?v=20260721-col-drag`

### Проверка
- [x] Deploy Production #29835393160 success

---

## 2026-07-21 — сворачивание списка листов после выбора

**Commit:** `2203b9e` — Collapse the sheet list after selecting a sheet.  
**Бэкап:** `mmtable-PROD-BACKUP-20260721-082922-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29814472019](https://github.com/skitoand/mmtables/actions/runs/29814472019)  
**Статус:** OK

### Что сделано
- После выбора листа меню страниц сворачивается
- Cache-buster: `app.js?v=20260721-sheet-collapse`

### Проверка
- [x] Deploy Production #29814472019 success

---

## 2026-07-21 — фикс переключения листов

**Commit:** `9169e69` / `57551fd` — Fix sheet switcher getting stuck on the previous sheet.  
**Бэкап:** `mmtable-PROD-BACKUP-20260721-082447-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29813990306](https://github.com/skitoand/mmtables/actions/runs/29813990306), [#29814174991](https://github.com/skitoand/mmtables/actions/runs/29814174991)  
**Статус:** OK

### Что сделано
- Переключатель листов синхронизируется с активным листом после клика
- URL без номера листа больше не сбрасывает на «Лист 1», берётся `activeSheetId`
- Надёжнее клик по имени листа, обновление UI при открытии меню
- Cache-buster: `app.js?v=20260721-sheet-switch`

### Проверка
- [x] Deploy Production success

---

## 2026-07-21 — подпись «режим просмотра» вместо жёлтого баннера

**Commit:** `0c746bf` — Replace public-view yellow banner with a quiet view-mode label.  
**Бэкап:** `mmtable-PROD-BACKUP-20260721-081116-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29813297880](https://github.com/skitoand/mmtables/actions/runs/29813297880)  
**Статус:** OK

### Что сделано
- Убран полноширинный жёлтый баннер на публичных ссылках
- Справа сверху — аккуратная подпись «режим просмотра»
- Cache-buster: `app.js?v=20260721-view-mode-label`

### Проверка
- [x] Deploy Production #29813297880 success

---

## 2026-07-21 — фикс публичной ссылки (frames)

**Commit:** `5107469` — Fix public link load crash when reordering frames.  
**Бэкап:** `mmtable-PROD-BACKUP-20260721-075651-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29812349179](https://github.com/skitoand/mmtables/actions/runs/29812349179)  
**Статус:** OK

### Что сделано
- Исправлена ошибка `seen.has is not a function` при открытии `/p/...` для документов с фреймами
- Из‑за неё показывалось «Публичная ссылка недействительна или отключена», хотя ссылка была включена
- Cache-buster: `app.js?v=20260721-public-link-frames`

### Проверка
- [x] Deploy Production #29812349179 success
- [x] `https://mmtable.crystalsystems.ru/p/74b93640ad28` открывает документ (52 shapes, guest-public)

---

## 2026-07-20 — контакты шаринга + модалка доступа как в БЗ

**Commit:** `db3ff74` — Remember past share contacts and align access modal with Knowledge Base.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-192726-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29772048664](https://github.com/skitoand/mmtables/actions/runs/29772048664)  
**Статус:** OK

### Что сделано
- История контактов `share_contacts`: все, с кем делились документами, подтягиваются в подсказки
- API `GET /api/me/share-contacts`; бэкафилл из уже выданных доступов
- Модалка доступа ближе к БЗ: без строки «роль + Добавить», подсказки по клику/Enter
- Подсказка скрывается при уходе курсора/фокуса из поля
- Cache-buster: `app.js?v=20260720-share-contacts2`, `styles.css?v=20260720-share-contacts2`

### Проверка
- [x] Deploy Production #29772048664 success
- [x] Бэкап `mmtable-PROD-BACKUP-20260720-192726-before-deploy.tar.gz`

---

## 2026-07-20 — доступ как в базе знаний + права редактора

**Commit:** `05e3169` — Match document sharing UI to Knowledge Base and let editors manage link access.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-163744-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29760409353](https://github.com/skitoand/mmtables/actions/runs/29760409353)  
**Статус:** OK

### Что сделано
- Модалка доступа в стиле базы знаний: пользователи, «Общий доступ», «Копировать ссылку», «Готово»
- Редактор может выдавать доступ и включать ссылку «Все, у кого есть ссылка» (только просмотр)
- API `/access` и `/public-link` доступны с роли editor+
- Cache-buster: `app.js?v=20260720-share-access-ui`, `styles.css?v=20260720-share-access-ui`
- Параллельно на KB (`e3c0914`, `ui-redesign`): редактор может включать ссылку на чтение; бэкап `knowledge-base-PROD-BACKUP-20260720-193739-before-deploy.tar.gz`

### Проверка
- [x] Deploy Production #29760409353 success
- [x] На проде cache-buster `share-access-ui`
- [x] KB health `https://bz.crystalsystems.ru/api/health` ok

---

## 2026-07-20 — сведения о файле справа от превью

**Commit:** `a8b089b` — Show selected file details beside the open-document preview.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-140358-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29748972630](https://github.com/skitoand/mmtables/actions/runs/29748972630)  
**Статус:** OK

### Что сделано
- В «Открыть документ» справа от превью — панель «Сведения»
- Показывает: создан, изменён, автор, размер, доступ, твоя роль
- API `/api/docs` отдаёт `ownerName`, `sizeBytes`, `accessCount`
- Cache-buster: `app.js?v=20260720-file-info-panel`, `styles.css?v=20260720-file-info-panel`

### Проверка
- [x] Deploy Production #29748972630 success
- [x] На проде есть `fileBrowserInfo`

---

## 2026-07-20 — меню ⋮ в диалоге файлов поверх модалки

**Commit:** `e1a9f94` — Fix file browser ⋮ menu appearing under the modal.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-135643-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29748441276](https://github.com/skitoand/mmtables/actions/runs/29748441276)  
**Статус:** OK

### Что сделано
- Context-menu z-index поднят выше модалок (31000)
- Меню ⋮ якорится к кнопке, а не «просвечивает» снизу под диалогом
- Cache-buster: `app.js?v=20260720-file-menu-z`, `styles.css?v=20260720-file-menu-z`

### Проверка
- [x] Deploy Production #29748441276 success
- [x] На проде `z-index:31000` для `.context-menu`

---

## 2026-07-20 — вкладки профиля: Аккаунт / Интеграции

**Commit:** `f130175` — Split profile modal into Account and Integrations tabs.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-125956-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29744376393](https://github.com/skitoand/mmtables/actions/runs/29744376393)  
**Статус:** OK

### Что сделано
- Профиль разделён на вкладки «Аккаунт» и «Интеграции»
- На «Аккаунт»: e-mail, имя, кнопка «Сменить пароль», «Сохранить»
- Bitrix24 и MCP перенесены на «Интеграции»
- Cache-buster: `app.js?v=20260720-profile-tabs`, `styles.css?v=20260720-profile-tabs`

### Проверка
- [x] Deploy Production #29744376393 success
- [x] На проде есть `profileTabAccountBtn` / `profileChangePasswordBtn`

---

## 2026-07-20 — кнопка «Открыть» в диалоге файлов

**Commit:** `fbaf3e1` — Add an explicit Open button to the file browser dialog.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-125446-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29744028850](https://github.com/skitoand/mmtables/actions/runs/29744028850)  
**Статус:** OK

### Что сделано
- В диалоге «Открыть документ» справа внизу рядом с «Закрыть» добавлена кнопка «Открыть»
- Открывает выбранный документ; без выбора кнопка неактивна
- Cache-buster: `app.js?v=20260720-file-open-btn`, `styles.css?v=20260720-file-open-btn`

### Проверка
- [x] Deploy Production #29744028850 success
- [x] На проде есть `fileModalOpenBtn` и cache-buster `file-open-btn`

---

## 2026-07-20 — подсказка роли для Доступ/Удалить

**Commit:** `e548c8a` — Clarify Access/Delete when the current role is not owner.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-082558-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29727855892](https://github.com/skitoand/mmtables/actions/runs/29727855892)  
**Статус:** OK

### Что сделано
- «Доступ» и «Удалить» снова кликабельны: при роли editor/reader показывается явная подсказка с текущей ролью
- Роль документа синхронизируется из кэша списка файлов
- Cache-buster: `app.js?v=20260720-share-role-hint`

### Проверка
- [x] Deploy Production #29727855892 success
- [x] https://mmtable.crystalsystems.ru отдаёт `share-role-hint`

---

## 2026-07-20 — доступ к файлам по UUID-алиасам

**Commit:** `3a40c80` — Fix document access settings when opened via legacy UUID URLs.  
**Бэкап:** `mmtable-PROD-BACKUP-20260720-082018-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29727541156](https://github.com/skitoand/mmtables/actions/runs/29727541156)  
**Статус:** OK

### Что сделано
- Access / public-link / activate / update / delete всегда работают по каноническому id документа
- Старые UUID-URL больше не дают пустой список доступов и не ломают отключение публичной ссылки
- Модалка «Доступ» поверх тулбара; недоступные пункты меню визуально приглушены
- Cache-buster: `app.js?v=20260720-share-alias-fix`, `styles.css?v=20260720-share-alias-fix`

### Проверка
- [x] Deploy Production #29727541156 success
- [x] https://mmtable.crystalsystems.ru → 200
- [x] На проде отдаются `share-alias-fix` assets

---

## 2026-07-19 — вложенные фреймы

**Commit:** `492d288` — Allow nesting frames inside frames on the canvas.  
**Бэкап:** `mmtable-PROD-BACKUP-20260719-133643-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29689210807](https://github.com/skitoand/mmtables/actions/runs/29689210807)  
**Статус:** OK

### Что сделано
- Фреймы можно вкладывать друг в друга (drag, обводка, «Поместить в фрейм»)
- При перетаскивании внешнего фрейма двигаются все потомки
- Защита от циклов; выбор самого глубокого родителя
- MCP: `frameName` на create/update; cache-buster `app.js?v=20260719-nested-frames-v1`

### Проверка
- [x] Deploy Production #29689210807 success
- [x] https://mmtable.crystalsystems.ru → 200
- [x] `app.js?v=20260719-nested-frames-v1` отдаёт `getFrameDescendants`

---

## 2026-07-19 — MCP: полный CRUD задач и автоматизаций BP

**Commit:** `b93c30e` — Expose full BP task and automation CRUD through MCP.  
**Бэкап:** `mmtable-PROD-BACKUP-20260719-130242-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29688125999](https://github.com/skitoand/mmtables/actions/runs/29688125999)  
**Статус:** OK

### Было / стало
Раньше: create BP, add stage, add/update task.  
Не было: автоматизации, delete task/stage/process, update stage, полные поля results/conditions.

### Tools
`add/update/delete_bp_automation`, `delete_bp_task`, `update/delete_bp_stage`, `delete_business_process`; расширены task fields и `list_business_processes`.

### Проверка
- [x] unit tests BP CRUD
- [x] `add_bp_automation` на проде

---

## 2026-07-19 — MCP: создание листов

**Commit:** `0389cd8` — Add MCP/API tools to create, rename, and delete document sheets.  
**Бэкап:** `mmtable-PROD-BACKUP-20260719-125749-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29687962596](https://github.com/skitoand/mmtables/actions/runs/29687962596)  
**Статус:** OK

### Что сделано
Tools `create_sheet` / `rename_sheet` / `delete_sheet` + REST `POST/PATCH/DELETE /api/v1/docs/<id>/sheets`.

### Проверка
- [x] unit tests layout_engine
- [x] deploy OK, `create_sheet` на проде

---

## 2026-07-19 — инструкция Cursor MCP для сотрудников

**Commit:** `25a4145` — Add simple Cursor MCP setup guide for employees.  
**Бэкап:** `mmtable-PROD-BACKUP-20260719-114026-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29685513354](https://github.com/skitoand/mmtables/actions/runs/29685513354)  
**Статус:** OK

### Что сделано
Простая пошаговая инструкция: токен в Профиле → копировать конфиг → вставить в Cursor `mcp.json` → проверка.

### Проверка
- [x] https://mmtable.crystalsystems.ru/docs/cursor-mcp-guide/index.html → 200
- [x] ссылка из Профиль → MCP

---

## 2026-07-19 — BP автоматизации, тогглы секций, growing lists

**Commit:** `1a95ca2` — Add BP automations with section toggles and growing-list cleanup.  
**Бэкап:** `mmtable-PROD-BACKUP-20260719-113755-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29685478769](https://github.com/skitoand/mmtables/actions/runs/29685478769)  
**Статус:** OK

### Что сделано
- Карточки **Автоматизация** над стадиями (жёлтый header, форма вверх, без самостоятельного resize)
- Тогглы слева у стадии 1: скрыть/показать все задачи и все автоматизации
- Восстановлена оригинальная иконка задачи (`bp-task-check-icon.svg`)
- Growing lists (результаты задач, условия/результаты автоматизаций): лишние пустые поля убираются
- При росте/сжатии формы автоматизации жёлтая кнопка остаётся якорем у стадии

### Проверка
- [x] Deploy Production #29685478769 success
- [x] CI post-deploy HTTP 200 (корень сайта)
- [ ] Ручная проверка UI: автоматизация/задача → тогглы → growing list → якорь header

---

## 2026-07-18 — Claude.ai OAuth для MCP

**Commit:** `aab125a` — Add Claude.ai OAuth support for MM Table MCP connectors.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-194523-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29658391758](https://github.com/skitoand/mmtables/actions/runs/29658391758)  
**Статус:** OK

### Что сделано
Разрешён OAuth redirect Claude `https://claude.ai/api/mcp/auth_callback`, loopback для Claude Code, CIMD fallback для claude.ai/anthropic.com, в UI/доках — инструкция подключения.

### Проверка
- [x] `POST /oauth/register` с Claude redirect → 201
- [x] metadata содержит `offline_access`
- [x] unit tests OAuth OK

### Как подключить
Claude → Customize → Connectors → Add custom connector → URL `https://mmtable.crystalsystems.ru/mcp` → Connect → логин MM Table.

---

## 2026-07-18 — fix ChatGPT OAuth CIMD 403

**Commit:** `58c440b` — Fix ChatGPT MCP OAuth when CIMD fetch is blocked by Cloudflare.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-190910-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29657238560](https://github.com/skitoand/mmtables/actions/runs/29657238560)  
**Статус:** OK

### Причина / фикс
ChatGPT шлёт `client_id` = URL CIMD на chatgpt.com; сервер получал **403** от Cloudflare → `invalid_client`. Добавлен fallback для known ChatGPT CIMD URL.

### Проверка
- [x] `/oauth/authorize` с ChatGPT client_id → 200 (форма входа), не 302 invalid_client

---

## 2026-07-18 — инструкция ChatGPT MCP со скриншотами

**Commit:** `7f8b656` — Add illustrated ChatGPT MCP setup guide with annotated screenshots.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-185404-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29656755064](https://github.com/skitoand/mmtables/actions/runs/29656755064)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `docs/chatgpt-mcp-guide/` | HTML + README + 6 аннотированных скриншотов |
| `docs/MCP.md` | ссылка на гайд |
| `index.html` | ссылка из Профиля → MCP |
| `scripts/deploy_prod.sh` | выкладка гайда |

### Проверка на проде

- [x] https://mmtable.crystalsystems.ru/docs/chatgpt-mcp-guide/index.html → 200

---

## 2026-07-18 — OAuth refresh tokens (как у Notion)

**Commit:** `cbfe067` — Add OAuth refresh tokens with rotation for MCP sessions.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-184641-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29656522648](https://github.com/skitoand/mmtables/actions/runs/29656522648)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `mcp_oauth.py` | access 1ч + refresh 90д, grant `refresh_token`, ротация refresh |
| `docs/MCP.md` | описание silent renewal |
| `tests/test_mcp_oauth.py` | тест refresh + invalidate old refresh |

### Проверка на проде

- [x] metadata `grant_types_supported` включает `refresh_token`
- [x] deploy OK / home 200

---

## 2026-07-18 — OAuth 2.1 для ChatGPT MCP

**Commit:** `a193192` — Add OAuth 2.1 for ChatGPT MCP connectors.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-184012-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29656312113](https://github.com/skitoand/mmtables/actions/runs/29656312113)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `mcp_oauth.py` | discovery, DCR/CIMD, authorize/token, PKCE, `oat_` tokens |
| `mcp_http.py` | `WWW-Authenticate` на 401; MCP только Bearer (не session cookie) |
| `server.py` | wiring OAuth + приём OAuth Bearer |
| `docs/MCP.md` | инструкция ChatGPT OAuth + Cursor PAT |
| `scripts/deploy_prod.sh` | выкладка `mcp_oauth.py` |

### Проверка на проде

- [x] `/.well-known/oauth-protected-resource` → resource `/mcp`
- [x] `/.well-known/oauth-authorization-server` → CIMD + S256
- [x] `POST /mcp` без токена → 401 + `WWW-Authenticate`
- [ ] ChatGPT: добавить connector URL → логин MM Table → tools

---

## 2026-07-18 — MCP remote + PAT + object API

**Commit:** `52d026d` — Include MCP Python modules in production deploy package. (feature: `bbc21db`)  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-162048-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29651770697](https://github.com/skitoand/mmtables/actions/runs/29651770697)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `server.py` | PAT (`api_tokens`), Bearer auth, `/api/me/tokens`, `/api/mcp/config` |
| `layout_engine/` | серверные мутации shapes/tables/BP/connectors |
| `api_v1.py` | object-level REST `/api/v1` |
| `mcp_http.py` | Streamable HTTP MCP на `/mcp` |
| `app.js` / `index.html` / `styles.css` | UI токенов в Профиле |
| `docs/MCP.md`, `docs/MCP_LAYOUT_CONTRACT.md` | документация |
| `scripts/deploy_prod.sh` | выкладка новых Python-модулей |

### Проверка на проде

- [x] публичный URL → 200
- [x] `POST /mcp` без токена → 401
- [ ] Профиль → создать MCP-токен → Cursor tools/list

---

## 2026-07-18 — независимое выравнивание текста + вход в редактирование из share

**Commit:** `f44182d` — Fix independent text align buttons and shared-doc edit entry.  
**Бэкап:** `mmtable-PROD-BACKUP-20260718-151221-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29649519161](https://github.com/skitoand/mmtables/actions/runs/29649519161)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | горизонталь/вертикаль текста больше не переписывают друг друга; публичная ссылка остаётся view-only, при личном доступе — кнопка «Открыть для редактирования» |
| `index.html` | cache-buster `align-axes-independent` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → выделить 2 фигуры: Left+Middle → клик Center → остаётся Center+Middle

---

## 2026-07-17 — шеврон: превью, жёлтый буллит, линия

**Commit:** `f36863e` — Fix chevron place preview, yellow depth handle, and missing SVG border.  
**Бэкап:** `mmtable-PROD-BACKUP-20260717-113102-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29577093241](https://github.com/skitoand/mmtables/actions/runs/29577093241)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | превью шеврона при создании; жёлтый буллит в overlay; цвет линии SVG хранится в `dataset.borderColor` (больше не пропадает) |
| `styles.css` | показ `.shape-param-handle` в overlay; SVG place-preview |
| `index.html` | cache-buster `chevron-border-fix-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → создать шеврон: сразу форма + жёлтый буллит + чёрная линия 1pt

---

## 2026-07-17 — выравнивание стадий БП в одну строку

**Commit:** `a8e45cd` — Align BP stages to a single row on every relayout.  
**Бэкап:** `mmtable-PROD-BACKUP-20260717-075601-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29564677532](https://github.com/skitoand/mmtables/actions/runs/29564677532)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `relayoutBpStagesAfter` выравнивает все стадии по общему `rowTop` (min top); исправляет «уехавшие вниз» при загрузке |
| `index.html` | cache-buster `bp-stage-row-align-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → документ «электрик»: все стадии РАСЧЕТ в одну строку

---

## 2026-07-17 — перетаскивание стадий БП с задачами

**Commit:** `7ea0922` — Drag BP stages with their tasks and reindex on drop.  
**Бэкап:** `mmtable-PROD-BACKUP-20260717-074914-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29564303368](https://github.com/skitoand/mmtables/actions/runs/29564303368)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | drag стадии двигает её задачи; по отпусканию — reindex `0..n-1`, relayout цепочки и задач |
| `index.html` | cache-buster `bp-stage-drag-reorder-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → перетащить стадию в другой слот; задачи едут вместе; «+» справа вставляет рядом

---

## 2026-07-17 — без автовыделения всей группы БП

**Commit:** `c97f6c1` — Disable auto group selection for sequential BP shapes.  
**Бэкап:** `mmtable-PROD-BACKUP-20260717-074640-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29564165609](https://github.com/skitoand/mmtables/actions/runs/29564165609)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | клик/ПКМ/создание/вставка БП больше не вызывают `selectGroup`; выделяется одна фигура; `groupId` и связи стадий/задач без изменений |
| `index.html` | cache-buster `bp-no-auto-group-select-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → клик по стадии выделяет только её, без синей рамки на весь процесс

---

## 2026-07-17 — relayout стадий БП сразу после удаления

**Commit:** `f93c07f` — Relayout BP stages immediately after stage deletion.  
**Бэкап:** `mmtable-PROD-BACKUP-20260717-074238-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29563939388](https://github.com/skitoand/mmtables/actions/runs/29563939388)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | после удаления стадии — compact индексов, relayout цепочки, удаление задач без стадии; `getBpStageLeftAfter` по logical box |
| `index.html` | cache-buster `bp-stage-delete-relayout-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → удалить стадию из середины — остальные сдвигаются сразу, без reload

---

## 2026-07-16 — вставка стадии БП по визуальному порядку

**Commit:** `ef9a557` — Fix BP stage insert to use visual order and relayout immediately.  
**Бэкап:** `mmtable-PROD-BACKUP-20260716-134419-before-deploy.tar.gz`  
**Деплой:** GitHub Actions [Deploy Production #29503464745](https://github.com/skitoand/mmtables/actions/runs/29503464745)  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | «+» слева/справа вставляет по `offsetLeft`; reindex `0..n-1`; `relayout` сразу; то же после drag/delete стадии |
| `index.html` | cache-buster `bp-stage-insert-visual-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → «+» справа от стадии ставит новую сразу справа, без прыжка после reload

---

## 2026-07-14 — значок заметки всегда виден

**Commit:** `118d821` — Show attached-note badges on all shapes, not only when selected.  
**Бэкап:** `mmtable-PROD-BACKUP-20260714-173225-before-deploy.tar.gz`  
**Деплой:** ручной `scripts/deploy_prod.sh`  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `syncAttachedNoteBadge` рисует значки для всех фигур с свёрнутой заметкой; клик сразу открывает заметку |
| `index.html` | cache-buster `note-badge-always-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → значок заметки виден без выделения фигуры
- [ ] клик по значку открывает заметку

---

## 2026-07-14 — прокрутка текста фигур по наведению

**Commit:** `6df3727` — Scroll shape text on hover like tables, without entering edit mode.  
**Бэкап:** `mmtable-PROD-BACKUP-20260714-143322-before-deploy.tar.gz`  
**Деплой:** ручной `scripts/deploy_prod.sh`  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `findScrollableWheelTarget` находит `.shape-text` под курсором (даже с `pointer-events:none`) |
| `index.html` | cache-buster `shape-text-hover-scroll-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → колесо над заметкой/фигурой с длинным текстом скроллит без входа в редактирование

---

## 2026-07-14 — без браузерного меню при Ctrl-соединителях

**Commit:** `251c049` — Suppress browser context menu during Ctrl connector pulls.  
**Бэкап:** `mmtable-PROD-BACKUP-20260714-140524-before-deploy.tar.gz`  
**Деплой:** ручной `scripts/deploy_prod.sh`  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | блокировка browser contextmenu на `.conn-arrow` и при Ctrl+/черновике соединителя (macOS Ctrl+click) |
| `index.html` | cache-buster `ctrl-connector-no-menu-v1` |

### Проверка на проде

- [x] публичный URL → 200
- [ ] hard refresh → Ctrl + тянуть синюю стрелку без меню браузера

---

## 2026-07-14 — фикс иконки «Текст» (404 whiteboard-icons)

**Commit:** (локальный, pending push) — fix text.svg deploy nesting + letter A icon  
**Бэкап:** `mmtable-PROD-BACKUP-20260714-114858-before-deploy.tar.gz`  
**Деплой:** ручной `scripts/deploy_prod.sh`  
**Статус:** OK

### Причина

`scp -r` в существовавший `/tmp/mmtable_whiteboard_icons` создавал вложенную папку → `text.svg` оказывался в `assets/whiteboard-icons/whiteboard-icons/text.svg` и отдавал 404. В тулбаре вместо «A» был битый placeholder.

### Выкатано

| Файл | Назначение |
|------|------------|
| `scripts/deploy_prod.sh` | заливка `*.svg` плоско без вложенной директории |
| `assets/whiteboard-icons/text.svg` | иконка буквы A; лежит в правильном пути на проде |

### Проверка на проде

- [x] `GET /assets/whiteboard-icons/text.svg` → 200
- [x] нет nested `assets/whiteboard-icons/whiteboard-icons/`
- [ ] hard refresh → в объектах иконка «A» у кнопки «Текст»

---

## 2026-07-14 — инструмент «Текст» (A) на рабочем столе

**Commit:** `46f6182` — Add text tool that places caret-first labels without fill or border.  
**Бэкап:** `mmtable-PROD-BACKUP-20260714-114400-before-deploy.tar.gz`  
**Деплой:** ручной `scripts/deploy_prod.sh` (push в GitHub временно недоступен из‑за SOCKS/proxy)  
**GitHub Actions:** не запускался  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | инструмент «Текст»: клик → мигающий курсор; Enter/клик вне — фигура без заливки и обводки; без рамки во время ввода; автовыход из инструмента после сохранения |
| `draw-tools.js` | сброс shape-place tool при переключении на рисование/лазер |
| `styles.css` | `text-tool-active`, `shape-text-tool`, скрытие selection chrome в режиме `is-text-placing` |
| `index.html` | cache-buster `text-tool-v3` |
| `assets/whiteboard-icons/text.svg` | иконка A в тулбаре объектов |

### Проверка на проде

- [x] gunicorn / публичный URL → 200
- [x] `index.html` отдаёт `app.js?v=20260714-text-tool-v3`
- [x] на сервере есть `assets/whiteboard-icons/text.svg` и код `placeTextShapeAtEvent`
- [ ] hard refresh → кнопка «Текст» в объектах
- [ ] клик по столу → курсор без рамки; Enter → обычная фигура; инструмент выключается

---

## 2026-07-13 — объекты, рисование/лазер, Ctrl/Alt коннекторы, тёмный БП

**Commit:** `9bc333c` — Add objects toolbar, draw/laser tools, and BP dark theme.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-192226-before-deploy.tar.gz`  
**GitHub Actions:** [run #29278196011](https://github.com/skitoand/mmtables/actions/runs/29278196011) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | тулбар «Объекты»; голубые стрелки по Ctrl, жёлтые ячеек по Alt; тёмные цвета base/стадий БП при смене темы |
| `draw-tools.js` | рисование (7) и лазерная указка (K) |
| `vendor/perfect-freehand.js`, `vendor/laser-pointer.js` | библиотеки freehand/лазера |
| `assets/whiteboard-icons/` | иконки меню объектов и палитры |
| `styles.css` | стили objects-toolbar, ctrl-connector-mode, тёмная тема задач БП |
| `index.html` | переключатели Форматирование/Объекты; cache-buster `bp-dark-stages-v1` |
| `bitrix-chart.js` | мелкие правки под текущий runtime |
| `scripts/deploy_prod.sh` | деплой draw-tools, vendor и whiteboard-icons |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200 (в workflow)
- [ ] hard refresh → тулбар «Объекты», рисование/лазер
- [ ] Ctrl → голубые стрелки; Alt у ячейки → жёлтые
- [ ] тёмная тема: фон и стадии БП не остаются светлыми

---

## 2026-07-13 — Bitrix24: тень, автообновление, загрузка, расширенный фильтр, фреймы

**Commit:** `2640ff2` — Improve Bitrix24 widgets: shadow format, refresh, loading, and filters.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-154505-before-deploy.tar.gz`  
**GitHub Actions:** [run #29263535744](https://github.com/skitoand/mmtables/actions/runs/29263535744) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `bitrix-chart.js` | тень через панель формата; автообновление графиков/карточек при смене фильтра; кэш GET (45 с) и серверный кэш stage history/fields; индикаторы загрузки; фильтр по любому полю (дата и списки) |
| `app.js` | формат тени для графика/фильтра; геометрическая привязка к фрейму; инструмент «Фрейм»; refresh вместо rebuild при загрузке layout |
| `server.py` | кэш stage history и fields meta (60 с) |
| `index.html` | фрейм в палитре; настройки расширенного фильтра; подсказка webhook |
| `styles.css` | убраны жёсткие тени у Bitrix-карточек; стили оверлея загрузки |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200 (в workflow)
- [ ] hard refresh → тень в панели формата у графика/фильтра/карточки
- [ ] смена фильтра обновляет график без перезагрузки страницы
- [ ] при загрузке данных виден спиннер/статус

---

## 2026-07-13 — фикс: Bitrix webhook на проде (bitrix-chart.js не деплоился)

**Commit:** `a5d1cc1` — Fix deploy backup when bitrix-chart.js is not yet on the server. (включает `c2da5ee` — добавление файла в deploy)  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-123143-before-deploy.tar.gz`  
**GitHub Actions:** [run #29250191217](https://github.com/skitoand/mmtables/actions/runs/29250191217) — success  
**Статус:** OK

### Причина

`index.html` подключал `bitrix-chart.js`, но скрипт деплоя его не выкладывал → 404 на проде → кнопка «Подключить» в профиле не работала (логика в `bitrix-chart.js`).

### Выкатано

| Файл | Назначение |
|------|------------|
| `scripts/deploy_prod.sh` | деплой `bitrix-chart.js`; бэкап не падает, если файла ещё нет на сервере |
| `DEPLOY.md` | `bitrix-chart.js` в списке runtime-файлов |
| прод | `bitrix-chart.js` → HTTP 200 |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] `curl -I http://127.0.0.1:4173/bitrix-chart.js` → 200
- [ ] подключение webhook в профиле — проверить вручную после hard refresh

---

## 2026-07-13 — график Bitrix24: количество или сумма по полю

**Commit:** `cd5ed33` — Add count or sum-by-field metric selection to Bitrix24 chart settings.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-122259-before-deploy.tar.gz`  
**GitHub Actions:** [run #29249637198](https://github.com/skitoand/mmtables/actions/runs/29249637198) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `index.html` | в настройках графика: показатель «Количество» / «Сумма по полю» и выбор поля |
| `bitrix-chart.js` | сохранение metric/sumField в конфиге графика, форматирование значений и легенды |
| `server.py` | chart-data суммирует выбранное поле по входам на стадию в каждый период |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200 (в workflow)
- [x] локально проверено: в ⚙ графика доступны показатель и поле для суммы

---

## 2026-07-13 — виджеты Bitrix24: график, карточка, фильтр дат

**Commit:** `560fc2f` — Add Bitrix24 charts, KPI cards, and date filter widgets to the workspace.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-121539-before-deploy.tar.gz`  
**GitHub Actions:** [run #29249187010](https://github.com/skitoand/mmtables/actions/runs/29249187010) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `bitrix-chart.js` | график, KPI-карточка и фильтр дат Bitrix24; формат дат на оси `dd.mm` под 45°; кэш справочников и мгновенное открытие настроек |
| `server.py` | API Bitrix24: воронки, стадии, поля, chart-data, card-data; карточка и график считают входы на стадию через stage history |
| `app.js` | контекстное меню Bitrix24, формулы по карточкам, форматирование KPI, интеграция с профилем |
| `index.html` | модалки настроек графика/карточки/фильтра, блок webhook в профиле |
| `styles.css` | стили виджетов Bitrix24 |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200 (в workflow)
- [ ] `curl -I https://mmtable.crystalsystems.ru/` — не проверено с локальной машины (SSL timeout)
- [x] локально проверено: карточка и график совпадают по сумме за период; настройки карточки открываются сразу

---

## 2026-07-13 — поля «Поля» задают отступ текста, а не позицию фигуры

**Commit:** `473e54d` — Fix text margin controls to adjust padding inside shapes, not shape bounds.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-103258-before-deploy.tar.gz`  
**GitHub Actions:** [run #29243130622](https://github.com/skitoand/mmtables/actions/runs/29243130622) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | поля «Поля» управляют `padding` текста в px (сверху/снизу/слева/справа/общие), значения сохраняются в документе |
| `index.html` | добавлен `fpR` (справа), дефолт отступов 10 px |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200
- [x] `curl -I https://mmtable.crystalsystems.ru/` → 200
- [x] локально проверено: отступы двигают текст внутри фигуры, рамка выделения не съезжает

---

## 2026-07-13 — выделение не масштабируется с zoom

**Commit:** `286ea9c` — Keep shape selection chrome at a constant screen size across zoom levels.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-100223-before-deploy.tar.gz`  
**GitHub Actions:** [run #29241301015](https://github.com/skitoand/mmtables/actions/runs/29241301015) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `styles.css` | рамка, маркеры и стрелки соединителей компенсируют `--desktop-zoom`, остаются одного экранного размера |
| `app.js` | `--desktop-zoom`, пересчёт padding/offset при zoom, relayout стрелок и group selection box |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200
- [x] `curl -I https://mmtable.crystalsystems.ru/` → 200
- [x] локально проверено: при 83% и 200% zoom рамка и буллеты не меняют размер

---

## 2026-07-13 — аккуратное выделение фигур

**Commit:** `1aa2c6c` — Refine shape selection frame and resize handles for a cleaner look.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-094637-before-deploy.tar.gz`  
**GitHub Actions:** [run #29240360268](https://github.com/skitoand/mmtables/actions/runs/29240360268) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `styles.css` | тонкая фиолетовая рамка выделения `#6965db`, квадратные маркеры 8×8 px вместо зелёных кругов 22 px |
| `app.js` | константа `SHAPE_SELECTION_PAD = 4` для позиционирования рамки и group selection box |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn healthcheck → 200
- [x] `curl -I https://mmtable.crystalsystems.ru/` → 200
- [x] локально проверено: ресайз за углы/стороны и голубые стрелки соединителей работают

---

## 2026-07-13 — docs-only коммиты не запускают автодеплой

**Commit:** `e30db0c` — Skip GitHub deploy on documentation-only commits.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-093247-before-deploy.tar.gz`  
**GitHub Actions:** [run #29239512985](https://github.com/skitoand/mmtables/actions/runs/29239512985) — success  
**Статус:** OK (runtime без изменений)

### Выкатано

| Файл | Назначение |
|------|------------|
| `.github/workflows/deploy.yml` | `paths-ignore`: `REVIEW.md`, `DEPLOY.md`, `AGENTS.md` — правки документации не дергают прод |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] последующие push только с REVIEW.md не запускают workflow

---

**Commit:** `81a3180` — Add REVIEW.md entry for the deploy journal documentation commit.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-093145-before-deploy.tar.gz`  
**GitHub Actions:** [run #29239449123](https://github.com/skitoand/mmtables/actions/runs/29239449123)  
**Статус:** OK (runtime без изменений; последний автодеплой только из‑за правки REVIEW.md)

### Выкатано

| Файл | Назначение |
|------|------------|
| `REVIEW.md` | дополнена запись о `27c0a78` |

### Проверка на проде

- [x] gunicorn и публичный URL → 200

---

**Commit:** `27c0a78` — Document today's deploys in REVIEW.md and formalize post-deploy journal updates.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-093041-before-deploy.tar.gz`  
**GitHub Actions:** [run #29239378993](https://github.com/skitoand/mmtables/actions/runs/29239378993) — success  
**Статус:** OK (runtime на проде без изменений)

### Выкатано

| Файл | Назначение |
|------|------------|
| `REVIEW.md` | записи о выкладках 2026-07-13 (GitHub Actions, sync, healthcheck, иконка) |
| `DEPLOY.md`, `AGENTS.md` | формат REVIEW: commit SHA + ссылка на Actions run |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] `curl -I https://mmtable.crystalsystems.ru/` → 200

---

**Commit:** `4d0b1cb` — Add MMTABLE source icon asset.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-092530-before-deploy.tar.gz`  
**GitHub Actions:** [run #29239037370](https://github.com/skitoand/mmtables/actions/runs/29239037370) — success  
**Статус:** OK (runtime на проде без изменений)

### Выкатано

| Файл | Назначение |
|------|------------|
| `Иконка MMTABLE.png` | исходник иконки в git; **не** входит в `deploy_prod.sh`, на сервер не копируется |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] `curl -I https://mmtable.crystalsystems.ru/` → 200

---

## 2026-07-13 — фикс healthcheck в deploy_prod.sh

**Commit:** `967c0cc` — Fix deploy healthcheck so GitHub Actions does not fail on gunicorn grep race.  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-085027-before-deploy.tar.gz`  
**GitHub Actions:** [run #29236840923](https://github.com/skitoand/mmtables/actions/runs/29236840923) — success  
**Статус:** OK

### Выкатано

| Файл | Назначение |
|------|------------|
| `scripts/deploy_prod.sh` | healthcheck через `curl` вместо обязательного `grep gunicorn`; CI больше не падает на гонке процессов |

### Проверка на проде

- [x] GitHub Actions завершился успешно
- [x] gunicorn и публичный URL отвечают 200

---

## 2026-07-13 — переход на деплой через GitHub Actions + синхронизация main с продом

**Commits:** `b594098` (workflow) + `7a556dc` (sync prod state); также в push: `ef49886`, `ec70d16`, `289bc52`  
**Бэкап:** `mmtable-PROD-BACKUP-20260713-084837-before-deploy.tar.gz`  
**GitHub Actions:** [run #29236733442](https://github.com/skitoand/mmtables/actions/runs/29236733442) — failure в CI, **прод обновлён** (известная гонка `grep gunicorn`)  
**Статус:** OK на проде; CI исправлен в `967c0cc`

### Выкатано

| Файл | Назначение |
|------|------------|
| `.github/workflows/deploy.yml` | автодеплой при `push` в `main` |
| `scripts/deploy_prod.sh` | деплой по SSH; поддержка `DEPLOY_SSH_KEY_CONTENT` для CI |
| `scripts/setup_github_deploy.sh` | настройка secrets в GitHub |
| `DEPLOY.md`, `AGENTS.md` | документация нового процесса |
| `app.js`, `index.html`, `styles.css`, `server.py` | синхронизация git с текущим продом |
| `assets/*` | favicon, apple-touch-icon, иконки БП |
| `docs/`, `scripts/`, `REVIEW.md`, прочие | вспомогательные файлы в репозитории |

### Проверка на проде

- [x] `app.js` на сервере 687689 байт — совпадает с продом до выкладки
- [x] gunicorn и `https://mmtable.crystalsystems.ru/` → 200
- [x] Secrets `DEPLOY_SSH_KEY`, `DEPLOY_HOST`, `DEPLOY_USER` настроены

---

## 2026-07-06 — новый БП без пользовательского стиля прямоугольника

**Бэкап:** `mmtable-PROD-BACKUP-20260706-130431-before-deploy.tar.gz`  
**Статус:** OK (`20260706-bp-create-factory-style`)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | при создании БП (base/stage/task) не применяется `defaultStyles['shape-rect']`; заводские `BP_FACTORY_VISUAL_OPTS` |
| `index.html` | cache-buster `20260706-bp-create-factory-style` |

### Проверка на проде

- [ ] Создать «Последовательный бизнес-процесс» → ступенчатые синие стадии, без градиента/тени/скругления
- [ ] Сброс стиля БП по-прежнему восстанавливает шаблон

---

## 2026-07-06 — сброс стиля БП к заводскому шаблону

**Бэкап:** `mmtable-PROD-BACKUP-20260706-124552-before-deploy.tar.gz`  
**Статус:** OK (`20260706-bp-reset-factory-style`)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `restoreBpProcessFactoryStyles()` — для БП восстанавливает шаблон (цвета стадий, без градиента/тени/скругления), а не `defaultStyles['shape-rect']` |
| `index.html` | cache-buster `20260706-bp-reset-factory-style` |

### Проверка на проде

- [ ] Выделить группу БП → «Сбросить к стилю по умолчанию» → ступенчатые синие стадии, зелёная последняя, лавандовая подложка, без градиента и тени
- [ ] Обычный прямоугольник по-прежнему сбрасывается к сохранённому пользовательскому стилю

---

## 2026-07-06 — кнопка «Сбросить к стилю по умолчанию»

**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260706-113843-before-deploy.tar.gz`  
**Статус:** OK (`20260706-reset-default-style`)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `resetCurrentStyleToDefault()` — применяет сохранённый `defaultStyles[type]` к выделению |
| `index.html` | кнопка «Сбросить к стилю по умолчанию» на вкладке Стиль |

### Проверка на проде

- [ ] Сохранить стиль прямоугольника как по умолчанию → изменить стадию БП → «Сбросить к стилю по умолчанию» возвращает сохранённый вид

---

**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260706-111942-before-deploy.tar.gz`  
**Статус:** OK (`20260706-text-valign`)

### Выкатано

| Файл | Назначение |
|------|------------|
| `styles.css` | `.shape-text` — CSS Grid + `align-content` для top/middle/bottom |
| `app.js` | `syncShapeTextVerticalAlign` выставляет `data-valign` вместо padding-хака |

### Проверка на проде

- [ ] Фигура с текстом → кнопка ↕ (по центру) — текст по вертикали посередине

---

**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260706-111624-before-deploy.tar.gz`  
**Статус:** OK (`app.js?v=20260706-rich-text-font-scale`)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | кнопки A+/A− меняют `font-size` у всех span в `textHtml`, не только у корня `.shape-text` |

### Проверка на проде

- [ ] Фигура с разными размерами слов → A+/A− увеличивает/уменьшает все пропорционально на 1px

---

**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260706-110642-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260706-orphan-handles`, gunicorn 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | удаление orphaned `shape-handles` из overlay при потере владельца; `purgeOrphanedInteractionControls`; сброс `groupSelectionBox` при загрузке листа |
| `index.html` | cache-buster `20260706-orphan-handles` |

### Проверка на проде

- [ ] Документ «Тест»: обновить страницу — «призрачные» зелёные кружки исчезают
- [ ] Выделить фигуру → Delete — ручки не остаются на столе
- [ ] Групповое выделение с нулевым размером не показывает кластер ручек

---

**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260705-113753-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260705-sheet-window-controls`, gunicorn 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `addShapeHandles` для sheet-window; `selectWindow` + overlay lift по `connId`; Delete/Backspace удаляет выбранное окно |
| `styles.css` | рамка выделения `.sheet-window.selected-window .shape-handles` |
| `index.html` | cache-buster `20260705-sheet-window-controls` |

### Проверка на проде

- [ ] Добавить окно Google Sheets на рабочий стол — появляется зелёная рамка с ручками
- [ ] Delete/Backspace удаляет выбранное окно
- [ ] Фигуры и таблицы — выделение и удаление без регрессий

---

**Полный бэкап до выкладки:** `mmtable-PROD-FULL-BACKUP-20260704-113104-manual.tar.gz` (~40 МБ)  
**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260704-143115-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260704-paste-group-v2`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | копирование всей группы при выборе любого её члена; при вставке — новый `groupId` на всех объектах; выбор `selectGroup` после paste |
| `index.html` | cache-buster `20260704-paste-group-v2` |

### Проверка на проде

- [ ] БП: выделить группу или одну стадию → Cmd+C / Cmd+D → вставка одной группой (общая рамка, drag всей группы)
- [ ] Formal: подписи фигур на месте

---

## 2026-07-04 — BP-стадии, частичное форматирование текста, правки dblclick

**Полный бэкап до выкладки:** `mmtable-PROD-FULL-BACKUP-20260704-112146-manual.tar.gz` (весь `/opt/apps/mmtable`, ~40 МБ: код, `workspace.db`, `workspace_documents`, `.venv`)  
**Бэкап скрипта деплоя:** `mmtable-PROD-BACKUP-20260704-142204-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260704-partial-format-v3`, healthcheck 200 на сервере и через nginx)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | выбор стадии BP при уже выбранной группе; красные «+» (fix `syncFormatPanel` / `tc`); dblclick — вход в редактирование без выделения слова; частичный inline-формат (B/I/U и др.); сохранение выделения при клике в панель «Формат» (в т.ч. свёрнутую) |
| `styles.css` | `.shape-text` → `display:block` (исправлен разъезд текста на столбцы после `<span>`) |
| `index.html` | cache-buster `20260704-partial-format-v3` |
| `server.py` | актуальная серверная версия из локалки |
| `assets/favicon.png`, `assets/apple-touch-icon.png` | иконки |

### Проверка на проде

- [ ] БП: клик по группе → клик по стадии → красные «+» слева/справа/снизу
- [ ] Двойной клик по фигуре — только курсор, без выделения слова
- [ ] Выделить фрагмент текста → **B** — жирным только выделение, текст не в столбцы
- [ ] Свёрнутая панель «Формат» → развернуть → применить **B** к выделению
- [ ] Formal / документы: подписи фигур на месте после автосохранения

---

## 2026-07-02 — z-order для мультивыделения и группы

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-185419-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260702-zorder-multi`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `getZOrderTargets()`: «На передний план» / «На задний план» работают для мультивыделения, формальной группы и одной фигуры |
| `index.html` | cache-buster `20260702-zorder-multi` |

### Проверка

- выделить несколько задач рамкой → «Положение» → «На передний план» / «На задний план»;
- то же для сгруппированных объектов.

---

## 2026-07-02 — возврат горизонтального смещения задач BP

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-184542-before-deploy.tar.gz`  
**Статус:** OK (`app.js?v=20260702-bp-task-offset`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | вернуть `BP_TASK_OFFSET_X = 30` в `getBpTaskLeftForStage`; ширина по-прежнему = нижняя часть стадии |
| `index.html` | cache-buster `20260702-bp-task-offset` |

---

## 2026-07-02 — ширина задач BP по нижней части стадии

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-184117-before-deploy.tar.gz`  
**Полный бэкап до выкладки:** `mmtable-PROD-FULL-BACKUP-20260702-153700-manual.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260702-bp-task-body-width`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `getBpStageBodyWidth` / `getBpTaskLeftForStage`: ширина задачи = ширина bbox стадии − chevron inset; left = offsetLeft стадии; убрана обратная подгонка стадии при resize задачи |
| `index.html` | cache-buster `20260702-bp-task-body-width` |

### Проверка

- Formal: задачи под нижней плоской частью chevron, без накопительного сдвига к концу процесса;
- подписи фигур сохраняются (hotfix `text` в `readShapeData` на месте).

---

## 2026-07-02 — HOTFIX: восстановление сохранения подписей фигур

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-183021-before-deploy.tar.gz`  
**Причина:** в `readShapeData()` отсутствовало поле `text` — любое автосохранение стирало подписи всех фигур.  
**База восстановлена из:** `mmtable-PROD-BACKUP-20260702-174917-before-deploy.tar.gz` (Formal: 89 подписей, 40 стадий с текстом).  
**Фикс:** вернуть `text: text ? (text.dataset.rawText ?? innerText) : ""` в `readShapeData`.  
**Cache-buster:** `20260702-save-text-hotfix`

**Важно:** до этого hotfix не открывать документы — автосохранение снова сотрёт подписи.

---

## 2026-07-02 — ОТКАТ: фикс смещения задач BP (неудачный)

**Откат с бэкапа:** `mmtable-PROD-BACKUP-20260702-181845-before-deploy.tar.gz`  
**Причина отката:** после выкладки `20260702-bp-task-drift` — кривая ширина задач, наложения, пропали названия стадий.  
**Восстановлено:** `app.js`, `index.html` из бэкапа до деплоя (`20260702-conn-label-format`).  
**База данных:** `workspace.db` восстановлена из `mmtable-PROD-BACKUP-20260702-180013-before-deploy.tar.gz` (в бэкапе 181845 тексты стадий уже были пустыми; в 180013 — есть, напр. «НОВЫЙ ЗАПРОС»).  
**Текущий cache-buster:** `20260702-conn-label-format`

---

## 2026-07-02 — фикс смещения задач BP от стадий (ОТКАЧЕН)

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-181845-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** ОТКАЧЕН — см. запись выше

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `layoutAllBpTasksInProcess`: горизонтальная сетка задач привязана к `getBpStageLeftAfter` вместо `left + taskWidth` — убран накопительный сдвиг (~16px/стадию) |
| `index.html` | cache-buster `20260702-bp-task-drift` |

### Проверка

- BP с 15–20 стадиями: задачи остаются под своими стадиями, стрелки не «уезжают» к концу процесса;
- вертикальный стек задач на одной стадии без изменений.

---

## 2026-07-02 — подписи на соединителях

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-174917-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260702-conn-label`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | подпись на соединителе: печать при выделении; разрыв линии под текст; перетаскивание вдоль стрелки |
| `styles.css` | `.conn-label`, ромб-ручка перетаскивания |
| `index.html` | cache-buster `20260702-conn-label` |

### Проверка

- выделить стрелку → напечатать текст → подпись в середине, линия с разрывом;
- перетащить подпись по телу стрелки;
- Backspace удаляет символы подписи, пустая подпись — удаляет соединитель как раньше.

---

## 2026-07-02 — «На передний план» выше соединителей

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-174423-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (`app.js?v=20260702-shape-above-conn`, healthcheck 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | явное «На передний план» поднимает фигуру выше стрелок (`aboveConnectors`); базовый z-index соединителей считается без таких фигур — стрелки по умолчанию остаются поверх |
| `index.html` | cache-buster `20260702-shape-above-conn` |

### Проверка

- новая стрелка при создании — поверх таблиц/фигур;
- «На передний план» у задачи — стрелка под блоком;
- «На задний план» — сбрасывает флаг, стрелки снова поверх.

---

## 2026-07-02 — скролл таблицы под соединителями + z-index BP-задач

**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-172604-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы на проде, `app.js?v=20260702-table-scroll-wheel`, healthcheck 200; скрипт завершился с code 1 на grep gunicorn)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | скролл таблицы при wheel над соединителем (`elementsFromPoint` + ручной scroll); авто-включение scroll после `renderTable()`; сохранение z-index BP-задачи после «На передний план» |
| `index.html` | cache-buster `20260702-table-scroll-wheel` |

### Проверка после деплоя

```bash
ssh ... "grep app.js /opt/apps/mmtable/index.html"
# app.js?v=20260702-table-scroll-wheel
curl -I http://127.0.0.1:4173/  # 200
```

Ручная проверка: таблица «ПАКЕТЫ (счета)» с перекрывающими стрелками — колёсико прокручивает строки; уменьшение шрифта в блоке задачи не сбрасывает z-index.

---

## 2026-07-02 — соединители ячеек: clamp, preview, handles

**Локальный бэкап:** `backups/MIndMapTable-LOCAL-BACKUP-20260702-171205-before-cell-clamp-edge-deploy.tar.gz`  
**Бэкап на сервере:** `mmtable-PROD-BACKUP-20260702-171211-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы на проде, gunicorn и публичный URL 200; скрипт завершился с code 1 на шаге grep gunicorn — известная гонка)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | зелёные handles в overlay; жёлтые стрелки ячеек (⌘/Ctrl); capped z-index соединителей (≤19950); preview-линия при протягивании (fixed overlay); clamp якоря ячейки при скролле таблицы; точка крепления на внешнем крае ячейки |
| `styles.css` | interaction-controls-layer; lifted cell guides; conn-draft-overlay |
| `index.html` | cache-buster `20260702-cell-clamp-edge` |

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
ssh ... "grep app.js /opt/apps/mmtable/index.html"
# app.js?v=20260702-cell-clamp-edge
curl -I http://127.0.0.1:4173/  # на сервере: HTTP/1.1 200 OK
```

Ручная проверка на проде:
- клик по таблице/фигуре → зелёная рамка и resize handles;
- ⌘/Ctrl + ячейка → жёлтые стрелки, preview-линия при drag;
- соединитель ячейка→ячейка, скролл таблицы → стрелка на видимом крае, не за блоком;
- стрелка на внешнем крае ячейки, не на тексте.

---

## 2026-07-02 — BP: ресайз связанных задач по ширине стадии

**Бэкап:** `mmtable-PROD-BACKUP-20260702-105220-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (код на сервере обновлён, локальный healthcheck `127.0.0.1:4173` = 200; скрипт завершился с code 1 на финальной проверке)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | в `layoutAllBpTasksInProcess()` ширина применяется ко всем задачам стадии, затем повторно считается auto-height; вторая и последующие задачи теперь корректно расширяются при изменении ширины стадии |

### Проверка после деплоя

```bash
python3 -c "... http://127.0.0.1:4173/ -> 200 ..."
python3 -c "... проверить chunk function layoutAllBpTasksInProcess ..."
```

Ручная проверка: у стадии с несколькими задачами растянуть ширину стадии и убедиться, что 2-я и следующие задачи тоже меняют ширину.

---

## 2026-07-02 — тёмная тема при выключенной заливке рабочего стола

**Бэкап:** `mmtable-PROD-BACKUP-20260702-102212-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (app.js на проде; gunicorn и URL 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | при `fillEnabled: false` не ставить `body { background: transparent }`, сбрасывать inline-фон — работает CSS `body` / `body.dark`; `setTheme()` вызывает `syncViewportDesktopBackground()` |
| `index.html` | cache-buster `app.js?v=20260702-dark-theme-no-fill` |

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
grep 'document.body.style.background = ""' /opt/apps/mmtable/app.js
```

Ручная проверка: документ Formal (заливка рабочего стола выкл.) → включить «Темная тема» → фон рабочего стола тёмный, не белый.

---

## 2026-07-01 (5) — BP: перевязка задач + соединители стадий

**Бэкап:** `mmtable-PROD-BACKUP-20260701-142616-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы установлены, gunicorn и публичный URL отвечают 200; скрипт завершился с code 1 на шаге grep gunicorn — известная гонка)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | перевязка задач между стадиями (dblclick → drag → подсветка → drop); соединительные стрелки на стадиях BP; drop на стадию другого BP-процесса; overlay не блокирует отпускание линии |
| `styles.css` | подсветка стадии `.bp-stage-drop-target`; стрелки conn выше кнопок «+»; без стрелок у фона BP |
| `index.html` | cache-buster `app.js?v=20260701-bp-conn-drop`, `styles.css?v=20260701-bp-conn-fix4` |

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
```

На проде: `app.js?v=20260701-bp-conn-drop`.

Ручная проверка: перевязка задачи между стадиями; вытягивание линии со стадии и закрепление на стадии другого последовательного BP.

### Откат

```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260701-142616-before-deploy.tar.gz
# перезапустить gunicorn
```

---

## 2026-07-01 (4) — переназначение задач BP между стадиями

**Бэкап:** `mmtable-PROD-BACKUP-20260701-115331-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы установлены, gunicorn и публичный URL отвечают 200; скрипт завершился с code 1 на шаге grep gunicorn — известная гонка, сервис работает)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | переназначение задачи на другую стадию: двойной клик → drag → подсветка стадии → drop с авто-раскладкой |
| `styles.css` | класс `.bp-stage-drop-target` — зелёная обводка стадии при наведении |
| `index.html` | cache-buster `app.js?v=20260701-bp-task-reassign`, `styles.css?v=20260701-bp-task-reassign` |

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
```

На проде в `index.html`: `app.js?v=20260701-bp-task-reassign`.

### Откат

```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260701-115331-before-deploy.tar.gz
# перезапустить gunicorn
```

---

## 2026-07-01 (3) — заголовок вкладки «Название - MMTable»

**Бэкап:** `mmtable-PROD-BACKUP-20260701-112602-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы установлены, gunicorn и публичный URL отвечают 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | `document.title` = «{имя документа} - MMTable» |
| `index.html` | дефолтный `<title>MMTable</title>`, cache-buster `app.js?v=20260701-doc-title` |

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
```

Во вкладке браузера: `Report - MMTable` (или другое имя открытого документа).

### Откат

```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260701-112602-before-deploy.tar.gz
# перезапустить gunicorn
```

---

## 2026-07-01 (2) — favicon: обрезка и прозрачный фон

**Бэкап:** `mmtable-PROD-BACKUP-20260701-111458-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы установлены, gunicorn и публичный URL отвечают 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `index.html` | ссылки на favicon `?v=20260701-crop`, `apple-touch-icon.png` |
| `assets/favicon.png` | 128×128, обрезка по содержимому, прозрачный фон |
| `assets/apple-touch-icon.png` | 180×180 для iOS |

### Кратко по изменениям

- Favicon обрезан по содержимому (убраны чёрные поля 682×1024)
- Прозрачный фон вместо чёрного — корректное отображение во вкладке браузера
- Осветлены контуры иконки для читаемости на светлой и тёмной вкладке
- В `DEPLOY.md` и `AGENTS.md` зафиксирован обязательный порядок: бэкап → деплой → `REVIEW.md`

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
```

Проверить иконку во вкладке: при необходимости закрыть вкладку и открыть сайт заново (кэш favicon).

### Откат

```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260701-111458-before-deploy.tar.gz
# перезапустить gunicorn
```

---

## 2026-07-01 — фильтр, стиль шапки, favicon, тёмная тема (свёрнутая панель)

**Бэкап:** `mmtable-PROD-BACKUP-20260701-110846-before-deploy.tar.gz`  
**Скрипт:** `bash scripts/deploy_prod.sh`  
**Статус:** OK (файлы установлены, gunicorn и публичный URL отвечают 200)

### Выкатано

| Файл | Назначение |
|------|------------|
| `app.js` | фильтр таблиц, сохранение градиента шапки (`normalizeTableStyleRecord`), clipboard, прочие правки сессии |
| `index.html` | favicon, cache-buster `app.js?v=20260630-table-style-save`, `styles.css?v=20260701-dark-fp-collapsed` |
| `styles.css` | фильтр, скругление таблиц, фон рабочего стола, свёрнутая панель форматирования в тёмной теме |
| `server.py` | серверные изменения (sharing, folders и др.) |
| `assets/favicon.png` | иконка приложения |

### Кратко по изменениям

- Фильтр по первой строке таблицы (исправления UI и высоты строк)
- Сохранение форматирования шапки таблицы (градиент заливки после перезагрузки)
- Favicon в вкладке браузера
- Видимость свёрнутого окна «Формат» в тёмной теме
- Форматирование рабочего стола (отключение сетки/фона)

### Проверка после деплоя

```bash
curl -I https://mmtable.crystalsystems.ru/
# HTTP/1.1 200 OK
```

Рекомендуется на проде: жёсткое обновление страницы (`Cmd+Shift+R`), проверить градиент шапки таблицы, favicon, свёрнутую панель форматирования в тёмной теме.

### Откат

```bash
ssh -i ~/.ssh/lumalms_deploy root@95.163.226.145
cd /opt/apps/mmtable
tar -xzf /opt/apps/backups/mmtable-PROD-BACKUP-20260701-110846-before-deploy.tar.gz
# перезапустить gunicorn
```

---

## 2026-06-30 — фильтр и правки UI (предыдущая выкладка)

**Бэкап:** `mmtable-PROD-BACKUP-20260630-234241-before-deploy.tar.gz`  
**Статус:** OK

Первая выкладка сессии: фильтр, скругление таблиц, исправления ручек строк.
## 2026-09-14 — надёжная синхронизация со Сферой

**Коммиты:** `dd2d36b04bf43e38db52a2d73aac3c00528a1bdc`, `8fb9c9e913b904a545c7e8f0f96f34173bad25f3`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/34833015423  
**Бэкап:** `/opt/apps/backups/mmtable-PROD-BACKUP-20260914-102435-before-deploy.tar.gz`  
**Статус:** OK

- Добавлены приёмник и обратная durable outbox-очередь синхронизации со Сферой: HMAC, журнал, идемпотентность, защита от конфликтов и устаревших событий, повторная доставка.
- В deployment-скрипт добавлена доставка нового модуля `sfera_sync.py`.
- Первичная выкладка `#34832697798` остановилась, потому что модуль не был включён в скрипт. Исправление опубликовано отдельным commit и успешно выложено workflow `#34833015423`.
- Проверка после выкладки: `mmtable.service` active; `http://127.0.0.1:4173/` и `https://mmtable.crystalsystems.ru/` вернули HTTP 200.

---
# Production deployment — 2026-09-14: Sfera open tickets

- Commit: `5260cbd5871bd02eb8ccd0258540cec054a64563`.
- Workflow: https://github.com/skitoand/mmtables/actions/runs/34846617625.
- Изменения: MMTable потребляет одноразовый Sfera-билет только для привязанного документа, создаёт ограниченную сессию и удаляет билет из конечного URL.
- Результат: workflow завершён успешно; `https://mmtable.crystalsystems.ru/` вернул HTTP 200.

---

## 2026-10-23 — переносы строк в ячейках таблицы

**Коммит:** `846a6e4289dfa4cd810d926d5f83e2644a200a83`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39912262091  
**Бэкап:** создаётся шагом деплоя (см. лог run)  
**Статус:** OK

- Причина: после выхода из ячейки `renderTable` ставил inline `white-space: normal/nowrap`, который схлопывал `\n` (данные в `cell.raw` сохранялись).
- Исправление: `app.js` — `pre-wrap` / `pre`; `styles.css` — `td` с `pre-wrap`; cache-buster `20261023-cell-newlines-v1`.
- Проверка: `node --check app.js`; на проде `index.html` отдаёт новый `?v=`, `app.js` содержит правку. Ручная проверка в UI не выполнена (локально нужен вход).

---

## 2026-10-23 — форматирование части текста внутри ячейки

**Коммит:** `a2723b363e4ea34649373880c3e21cce44bd7560`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39915046400  
**Бэкап:** создаётся шагом деплоя (см. лог run)  
**Статус:** OK

- Ячейка хранит `html` (санитизированный inline-markup) + `htmlRaw` (текст, для которого html валиден); при расхождении с `raw` html игнорируется.
- Ctrl/Cmd+B/I/U, Ctrl+Shift+X при редактировании; панель формата (жирный/курсив/зачёркнутый/цвет/размер/шрифт) применяется к выделенному фрагменту, без выделения — к ячейке целиком, как раньше.
- Санитайзер разрешает `text-decoration-line`; копирование ячеек переносит html.
- Проверка: `node --check`; в браузере проверен результат `execCommand` → санитайзер (стили и переносы сохраняются). Сквозная проверка в UI не выполнена (нужен вход).

---

## 2026-10-23 — HTML-блок (окно с произвольным HTML)

**Коммит:** `3cc49a27b15aaf88f0eefe010d46ce5c0a838a68`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39918806859  
**Бэкап:** создаётся шагом деплоя (см. лог run)  
**Статус:** OK

- Новый объект «HTML-блок» (тулбар объектов): вариант sheet-window с `kind: "html"`, код хранится в документе (`html`), рендер через `iframe srcdoc`.
- Изоляция: `sandbox="allow-scripts allow-forms allow-popups allow-modals"` без `allow-same-origin` — код не видит приложение/сессию.
- Ресайз как у окон: угол — масштаб содержимого, стороны — размер поля. Кнопка ✎ — редактор кода, ↻ — перезапуск, лимит 1 000 000 символов.
- Проверка: `node --check`; локально (без входа, прямым вызовом) — рендер, изоляция (`contentDocument` недоступен), ресайз стороной/углом, обновление кода; прод отдаёт новую версию и иконку. Сквозная проверка через UI под аккаунтом не выполнена.

---

## 2026-10-23 — HTML-блок через MCP и REST API

**Коммит:** `8f4e25c9885aa0735d7d32401e6da1fac59fea4c`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39929302794  
**Бэкап:** создаётся шагом деплоя (см. лог run)  
**Статус:** OK

- MCP: `create_html_block`, `update_html_block`, `get_html_block`; `delete_shapes` и `move_shapes` принимают id блока (`window-N`); `describe_sheet`/`get_document_overview` показывают `htmlBlocks` и счётчик.
- REST: `POST /api/v1/docs/<id>/html-blocks`, `PATCH /api/v1/docs/<id>/html-blocks/<blockId>`.
- Размеры `width`/`height` — область содержимого (шапка 40px добавляется сервером); лимит html 1 000 000 символов.
- Проверка: `python3 -m unittest discover -s tests` — 35 тестов OK (добавлен тест жизненного цикла блока); после выкладки прод отдаёт 200, новый REST-маршрут отвечает 401 без токена. Вызов новых MCP-инструментов на проде с токеном не выполнялся.

---

## 2026-10-23 — Read-only доступ к данным листа из HTML-блока

**Коммит:** `5109cb45` (app.js, index.html)
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39938620202
**Бэкап:** создаётся шагом деплоя (см. лог run)
**Статус:** OK

- Код внутри HTML-блока теперь может читать данные любой таблицы/фигуры текущего листа: `mmtable.getTable(shapeId)`, `mmtable.getShape(shapeId)`, `mmtable.onChange(shapeId, cb)`. Реализовано как чистый клиентский postMessage-мост: маленький шим-скрипт автоматически подставляется перед кодом блока в `srcdoc` (сам сохранённый `html` не меняется), родитель отвечает данными из той же живой модели, что уже используется для сохранения (`readShapeData`/`__tableApi.dumpState()`) — новых серверных эндпоинтов не потребовалось.
- Только чтение: сайт-блок по-прежнему без `allow-same-origin` и не может писать в документ. `scheduleLayoutSave` теперь рассылает всем открытым HTML-блокам лёгкий сигнал `change`, по которому блок обычно перезапрашивает нужные ему таблицы.
- Важное ограничение: мост работает только для правок, сделанных в самой вкладке браузера (живая DOM-модель). Правки через MCP/REST с другого клиента не долетают до уже открытой вкладки без перезагрузки документа — это существовавшее ограничение автосохранения, не специфичное для этой фичи.
- Проверка: `node --check app.js` OK; `python3 -m unittest discover -s tests` — 35 тестов OK (серверный код не менялся). Локально (без входа, прямым вызовом внутренних функций, т.к. гостевой режим требует реальной авторизации) — создана тестовая таблица и три HTML-блока: подтверждены `getTable`/`getShape` с реальными данными, отказ с понятной ошибкой на несуществующий `shapeId`, и доставка `change`-уведомления с переcчитанными данными после правки ячейки. После выкладки прод отдаёт обновлённый `app.js` (проверено `curl` по новому cache-buster). Сквозная проверка в UI под аккаунтом не выполнена.

---

## 2026-10-23 — HTML-блок: колесо мыши и проверка ресайза

**Коммит:** `8601c8cc4bce693dfe733c89707bda8905f90bc7`  
**GitHub Actions:** https://github.com/skitoand/mmtables/actions/runs/39937128207  
**Бэкап:** создаётся шагом деплоя (см. лог run)  
**Статус:** OK

- Баг: обычное колесо над HTML-блоком масштабировало содержимое (поведение окон с таблицами). Теперь: без модификатора колесо не масштабирует; у выбранного блока клики и скролл идут внутрь iframe (клик по блоку выделяет его и включает «живой» режим, Esc — выход), у невыбранного колесо отдаётся рабочему столу; Ctrl/Alt/Cmd+колесо по-прежнему масштабирует.
- Ресайз проверен в браузере реальными событиями на ручках: стороны e/w/n/s меняют размер поля (живая ширина/высота iframe меняется, pageScale не меняется), углы se/nw меняют масштаб.

## 28.11.2026 — таблицы Сферы во вкладках Битрикс24

- Production commit: `a33a349fe456002f7800bbac1d84ffd3c5889244` (PR #13).
- Actions: https://github.com/skitoand/mmtables/actions/runs/46131462435 — verify/deploy success.
- Изменение: только доверенный `https://salesrecruitment.bitrix24.ru` добавлен в ограниченный frame-ancestors для document embed и ticket redirect, чтобы работала цепочка Б24 → адаптер → Сфера → MMTable. Обычные страницы сохраняют SAMEORIGIN; данные/хранение/права не менялись.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261128-093929-before-deploy.tar.gz`.
- Проверки: CI Python/Node успешны; production HTTP 200; реальный публичный embed-ответ содержит портал в CSP, X-Frame-Options отсутствует только в предусмотренном embed.

## 28.11.2026 — cookie встроенной сессии Сферы внутри Б24

- Production commit: `6d5baef059ae7d6b7489c4e2085fe04ea7d0a2cf` (PR #15).
- Actions: https://github.com/skitoand/mmtables/actions/runs/46145473124 — verify/deploy success.
- Изменение: только успешно авторизованная embed-сессия Сферы получает Secure/HttpOnly/SameSite=None/Partitioned. Обычные сессии сохраняют прежние настройки. Выход удаляет cookie в той же partition.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261128-123635-before-deploy.tar.gz`.
- Проверки: 46 Python-тестов в существующем локальном окружении, CI Python/Node успешны; production HTTP 200 и systemd active после публикации. Пользовательские материалы не изменялись.

## 28.11.2026 — восстановлено открытие MMTable из Сферы

- Production commit: `fe9650a606f11b3c4db3c8b4dd425b95f3e09bcc` (PR #17).
- Actions: https://github.com/skitoand/mmtables/actions/runs/46166702600.
- Причина HTTP 500 в `/auth/sfera/open`: фоновая доставка outbox держала SQLite write transaction между сетевыми запросами всего пакета. В журнале подтверждён `sqlite3.OperationalError: database is locked`.
- Исправление: отдельный commit статуса/журнала каждого события до следующего сетевого запроса; отправка только committed событий; WAL и timeout 10 секунд; флаг отключения фонового доставщика учитывается тестовыми окружениями.
- Перед восстановлением сервис MMTable остановлен; база и rollback journal сохранены в `/opt/apps/backups/mmtable-lock-recovery-20261128-164302.tar.gz`. `PRAGMA quick_check` вернул `ok`, включён WAL. База не восстанавливалась из старой копии, journal не удалялся вручную.
- Deploy backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261128-164411-before-deploy.tar.gz`.
- Проверки: 51 Python-тест локально, CI Python/Node; регрессии параллельной записи во время доставки и входа при активном читателе. Публичный read-only WebKit проверяет цепочку Б24 → адаптер → Сфера → MMTable, авторизацию и наличие currentDocumentId в настоящем редакторе. Изменения пользовательского содержимого блокируются тестом. Chrome не использовался.

## 28.11.2026 — draft equality, document startup and embed reload

- Runtime: `90cd644da1ab56d1c565b8442e25eb956583f42e` (PR19); Actions https://github.com/skitoand/mmtables/actions/runs/46173588151.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261128-180154-before-deploy.tar.gz`.
- False draft warnings: JSON object key order differs between browser payloads and Flask responses. Use one structural content comparison for draft acknowledgement, recovery, and canvas checks, preserving array order, meaningful changes and existing 409/lock enforcement. JSON-omitted optional undefined properties do not cause false differences.
- Document-route `/api/me?documentId=...` reads only authorized document metadata, avoiding full accessible catalog loading. Catalog size is calculated by SQLite instead of copying all layout JSON into Python. Normal full-catalog behavior remains on unqualified `/api/me`.
- Document navigation retains `embed=sfera` and valid theme, preventing reload from receiving standalone SAMEORIGIN headers. No security-header scope was broadened.
- Validation: 54 Python tests; Node save/draft tests; disposable actual Sfera/MMTable WebKit tests persist reordered same-content draft, reload without recovery warning, retain genuinely changed draft, and verify expanded document geometry/continuity. Production content is not modified by acceptance checks. Installed SHA/health and live acceptance recorded after deployment.

Post-publication: Actions verify/deploy success, installed SHA matches 90cd644da1ab56d1c565b8442e25eb956583f42e, service active and public HTTP 200. Read-only public opening uses compact me and successful activate (HTTP 200), retains embed query and has no draft notice in a fresh browser profile. Measured initial document open 3653 ms; me 751 ms and activate 403 ms in that single run (not a before/after benchmark). Real fixture edit → acknowledged save → reload also retained the change without recovery warning. The user’s browser-specific genuinely different drafts remain recoverable; production acceptance does not clear them.

## 28.11.2026 — rendering-only draft archival and cache refresh

- Runtime: aefb53f7781f079754336a4eb85a99c7cf9cc8db (PR21). Actions: https://github.com/skitoand/mmtables/actions/runs/46177319943.
- Backup: /opt/apps/backups/mmtable-PROD-BACKUP-20261128-184256-before-deploy.tar.gz.
- The supplied browser draft was compared privately against the server: authored text/relations match; 52 differences are zoom and automatically positioned BP task/automation geometry. No customer payloads were committed.
- Recovery classification ignores only view scale/active sheet and derived top/z-index/automatic height on automatic BP tasks/automation; manual positioning flags, IDs, content, width and all other properties remain significant. Before removing a render-only blocking notice, the complete original record must be durably archived under a separate account/document key. Its download is available in File. Failed archival retains recovery. Existing content-conflict and lock checks remain.
- Updated app/document-save asset URLs so existing browsers receive the changed implementation. 54 Python tests and Node save/recovery tests pass. Actual disposable browser replay with the supplied draft plus server snapshot verifies archived raw draft, no blocking notice, genuine-change recovery and expanded-document continuity. Exact same-content equality remains separate from rendering-only classification.

Post-publication: Actions verify/deploy success; installed SHA matches the runtime, service active and public app HTML advertises app/document-save v20261128-recovery3. Public read-only acceptance explicitly reads the target document (not the session-global current-layout endpoint), injects the supplied draft only into an isolated browser profile, verifies rendering-equivalence, durable IndexedDB archival with full raw-layout equality, pending=false and no recovery banner. The same document then opens expanded with preserved editor and no banner. Production layout writes are blocked. No original user browser storage or server document was overwritten.

## 04.12.2026 — isolated editor locks and autosave recovery in Bitrix embeds

- Runtime: `5df61bbaf3dd02787d1c18be78b7d224d3aa50f4` (PR #25). Actions: https://github.com/skitoand/mmtables/actions/runs/47329700632.
- Root causes: same-origin MMTable iframes in one Bitrix tab shared a sessionStorage lock identity, so a second viewer could release the first writer's lock; browser background suspension could also outlive the 120-second lock. Production access logs showed four autosave HTTP 403 responses on 04.12; logs alone do not identify which case caused a particular user's draft.
- Every live editor now uses a separate in-memory lock identity. Presence requests are serialized and responses from a departed document/account/mode are ignored. On `lock_required` only, autosave reacquires through the existing presence endpoint and retries once with the exact original payload and optimistic version. Focus/visibility restoration renews edit presence and schedules outstanding saves. Another editor's lock, permission denial and version conflicts remain enforced; drafts are not deleted or silently applied.
- Local validation: 54 Python tests; existing Node save/draft, connector geometry and image crop checks. Actual WebKit with disposable Flask/SQLite and two same-origin iframes verifies distinct identities despite shared legacy sessionStorage, viewer/close isolation, expired lock 403→200 with unchanged base/payload, focus recovery, acknowledged edit/reopen without a recovery notice, stale presence response after leaving a document, 409 preservation and another editor's lock. The new browser test fails against the old production app.js. No Chrome or production document writes.
- Backup: `/opt/apps/backups/mmtable-PROD-BACKUP-20261204-115703-before-deploy.tar.gz`. Actions verify/deploy completed successfully. Installed `.deployed-commit` equals the runtime SHA, systemd is active, and installed app.js/index.html/server.py SHA256 values match source. Public HTML and the new app.js asset return HTTP 200 and match source byte-for-byte. The backup exists. Restarted only MMTable through its existing workflow; production documents and original browser storage were not edited by acceptance checks. Live editing in the user’s existing Bitrix browser remains for user confirmation.
