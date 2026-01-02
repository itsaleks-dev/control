const analytics = useAnalyticsApi();

analytics.search(query);
analytics.addToCart(product, qty);
analytics.purchase(order);
для UI

shared/ui/Carousel (или shared/ui/Marquee)

useDebounce
задержка ввода

useThrottle
ограничение частоты

useIntersection
lazy-render
useMedia
media queries
useClickOutside
закрытие модалок

useEvent
безопасные listeners

useHover
hover-состояние

useLockBodyScroll
блок скролла

usePrevious
предыдущее значение

useStableCallback
защита от ререндеров

useMounted
mounted flag
useAutoFocus
focus logic

Добавить унификацию PageSection

<Seo meta={buildCategorySeo(category)} />
<Seo meta={buildSearchSeo(query)} />

• OpenGraph шаблоны для соцсетей
• robots.txt + sitemap.xml
• noindex для Cart / Checkout / Search

правильная сортировка

    •	Search v2 под флагом
    •	новый Checkout
    •	A/B analytics
    •	локализацию фич под страны
