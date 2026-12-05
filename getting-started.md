---
title: "Первый плагин"
nav_order: 2
---

# Первый плагин

## Формат пакета

`.plugin` для Desktop — ZIP с двумя файлами в корне:

```text
my_plugin.plugin
├── metainfo.json
└── main.py
```

`metainfo.json`:

```json
{
  "id": "my_plugin",
  "name": "My Plugin",
  "description": "My exteraGram Desktop plugin",
  "author": "Your name",
  "version": "1.0.0",
  "platform": "desktop",
  "requirements": []
}
```

`id` и `name` обязательны. Используйте простой уникальный `id` из букв, цифр и `_`.
`platform: android` отклоняется установщиком. `icon` пока не загружается из Android sticker packs;
окно установки использует стандартный значок. `min_version` сейчас не обеспечивает проверки
совместимости SDK. Сверяйте `desktop_api.get_capabilities()` в коде.

Зависимости из `requirements` показываются в установщике, но автоматической установки pip-пакетов нет.
Плагины выполняются с доступом Python к файлам и сети пользователя; это не песочница.

## Пример команды

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.log("Loaded")

    def on_send_message_hook(self, account, params):
        if params.get("text", "").strip() == ".hello":
            return HookResult(HookStrategy.MODIFY, {"text": "Привет!"})
        return HookResult()
```

Переопределённый хук отправки вызывается автоматически. Для совместимости можно вызвать
`self.add_on_send_message_hook()` в `on_plugin_load`; поддержан приоритет `0`.

## Упаковка

Из каталога, содержащего `main.py` и `metainfo.json`:

```powershell
python -m zipfile -c my_plugin.plugin main.py metainfo.json
```

Установите через **Настройки → exteraGram → Plugins → Install from file…**.
Пакет из Windows и `.plugin` из чата используют то же окно предпросмотра.
Обычный Android `.plugin` является Python-текстом, а не ZIP: его сначала нужно адаптировать и упаковать.
Копирование или переименование файла не переносит Java-зависимости.

Готовый пример: `coin_flip_desktop.plugin`; исходники — `test_plugin/coin_flip`.
Оригинальный `coin_flip.plugin` сохранён отдельно.

## Обновление

Перед заменой установленного плагина отключите/удалите предыдущий через интерфейс и установите новый.
Текущий установщик ещё не реализует надёжную транзакционную замену уже загруженного экземпляра;
не используйте повторную установку поверх активного плагина как механизм горячего обновления.
