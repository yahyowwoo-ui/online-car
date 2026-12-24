// Словари подключаются первыми: остальные файлы читают переводы уже при запуске
import tg from '../lang/tg.json';
import ru from '../lang/ru.json';
globalThis.__nrDict = { tg, ru };
