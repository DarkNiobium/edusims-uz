


// --- MASSIVE CATALOG DATA ---
export const LAB_TOOLS = [
    // =========================================================================
    // --- COMPUTER SCIENCE: ALGORITHMS (VisuAlgo & Others) ---
    // =========================================================================
    {
        id: 'cs-sorting',
        title: {
            uz: 'Saralash Algoritmlari',
            en: 'Sorting Algorithms',
            ru: 'Алгоритмы Сортировки'
        },
        description: {
            uz: 'Katta ma\'lumotlar to\'plamida Bubble, Merge, Quick, Heap va Shell sort vizualizatsiyasi.',
            en: 'Visualization of Bubble, Merge, Quick, Heap, and Shell sort on large datasets.',
            ru: 'Визуализация алгоритмов Bubble, Merge, Quick, Heap и Shell sort на больших наборах данных.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/sorting?mode=embed',
        thumbnailUrl: 'https://miro.medium.com/1*5txLfyTS2yKX_jo0a1gQNQ.png',
        tags: ['algorithms', 'sorting', 'bubble', 'merge', 'quick']
    },
    {
        id: 'cs-bst',
        title: {
            uz: 'Binar Qidiruv Daraxtlari',
            en: 'Binary Search Trees',
            ru: 'Бинарные Деревья Поиска'
        },
        description: {
            uz: 'BST va AVL daraxtlariga kiritish, o\'chirish va aylanib chiqish (In-order, Pre-order).',
            en: 'Insertion, deletion, and traversal (In-order, Pre-order) in BST and AVL trees.',
            ru: 'Вставка, удаление и обход (In-order, Pre-order) в деревьях BST и AVL.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/bst?mode=embed',
        thumbnailUrl: 'https://miro.medium.com/0*rITJuVzwJRMA0Zjz.png',
        tags: ['algorithms', 'tree', 'bst', 'avl', 'data structures']
    },
    {
        id: 'cs-graph-traversal',
        title: {
            uz: 'Grafni Aylanib Chiqish (DFS/BFS)',
            en: 'Graph Traversal (DFS/BFS)',
            ru: 'Обход Графа (DFS/BFS)'
        },
        description: {
            uz: 'Yo\'naltirilgan/yo\'naltirilmagan graflarda Chuqurlik va Kenglik bo\'yicha qidiruv.',
            en: 'Depth-First and Breadth-First Search in directed/undirected graphs.',
            ru: 'Поиск в глубину и в ширину в ориентированных/неориентированных графах.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/dfsbfs?mode=embed',
        thumbnailUrl: 'https://docs.omniverse.nvidia.com/kit/docs/omni.graph.exec/0.9.6/_images/ef-graph-traversal-02.svg',
        tags: ['algorithms', 'graph', 'bfs', 'dfs', 'nodes']
    },
    {
        id: 'cs-shortest-path',
        title: {
            uz: 'Eng Qisqa Yo\'l (Dijkstra)',
            en: 'Shortest Path (Dijkstra)',
            ru: 'Кратчайший Путь (Дейкстра)'
        },
        description: {
            uz: 'Dijkstra, Bellman-Ford va Floyd-Warshall yordamida yo\'l topish vizualizatsiyasi.',
            en: 'Visualization of pathfinding using Dijkstra, Bellman-Ford, and Floyd-Warshall.',
            ru: 'Визуализация поиска пути с использованием алгоритмов Дейкстры, Беллмана-Форда и Флойда-Уоршелла.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/sssp?mode=embed',
        thumbnailUrl: 'https://i.ytimg.com/vi/CmIQ29cUGiE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDbFdJhFU-_ZJx35oDipLNezizmsA',
        tags: ['algorithms', 'dijkstra', 'pathfinding', 'graph']
    },
    {
        id: 'cs-linked-list',
        title: {
            uz: 'Bog\'langan Ro\'yxat va Stek',
            en: 'Linked List and Stack',
            ru: 'Связанный Список и Стек'
        },
        description: {
            uz: 'Linked List, Stack, Queue va Deque ustida bosqichma-bosqich amallar.',
            en: 'Step-by-step operations on Linked List, Stack, Queue, and Deque.',
            ru: 'Пошаговые операции со связанным списком, стеком, очередью и деком.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/list?mode=embed',
        thumbnailUrl: 'https://visualgo.net/img/gif/list.gif',
        tags: ['algorithms', 'list', 'stack', 'queue', 'memory']
    },
    {
        id: 'cs-hashtable',
        title: {
            uz: 'Xesh Jadval',
            en: 'Hash Table',
            ru: 'Хеш-таблица'
        },
        description: {
            uz: 'To\'qnashuvlarni hal qilish strategiyalari: Separate Chaining vs Open Addressing.',
            en: 'Collision resolution strategies: Separate Chaining vs Open Addressing.',
            ru: 'Стратегии разрешения коллизий: Метод цепочек vs Открытая адресация.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/hashtable?mode=embed',
        thumbnailUrl: 'https://visualgo.net/img/gif/hashtable.gif',
        tags: ['algorithms', 'hashing', 'map', 'key-value']
    },
    {
        id: 'cs-heap',
        title: {
            uz: 'Binar Uyumi (Heap)',
            en: 'Binary Heap',
            ru: 'Двоичная Куча (Heap)'
        },
        description: {
            uz: 'Min-Heap va Max-Heap vizualizatsiyasi va Priority Queue amallari.',
            en: 'Min-Heap and Max-Heap visualization and Priority Queue operations.',
            ru: 'Визуализация Min-Heap и Max-Heap и операции с приоритетной очередью.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/heap?mode=embed',
        thumbnailUrl: 'https://visualgo.net/img/gif/heap.gif',
        tags: ['algorithms', 'heap', 'priority', 'queue']
    },
    {
        id: 'cs-recursion',
        title: {
            uz: 'Rekursiya Daraxti',
            en: 'Recursion Tree',
            ru: 'Дерево Рекурсии'
        },
        description: {
            uz: 'Stek chuqurligini tushunish uchun rekursiv chaqiruvlarni ko\'rish.',
            en: 'Visualize recursive calls to understand stack depth.',
            ru: 'Визуализация рекурсивных вызовов для понимания глубины стека.'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/recursion?mode=embed',
        thumbnailUrl: 'https://www.gatevidyalay.com/wp-content/uploads/2018/06/Recursion-Tree-Method-for-solving-recurrences.png',
        tags: ['algorithms', 'recursion', 'fractal']
    },
    {
        id: 'cs-bitmask',
        title: {
            uz: 'Bitli Amallar',
            en: 'Bitwise Operations',
            ru: 'Побитовые Операции'
        },
        description: {
            uz: 'Butun sonlar ustida bitli amallar (AND, OR, XOR, siljitish).',
            en: 'Bitwise operations on integers (AND, OR, XOR, shift).',
            ru: 'Побитовые операции над целыми числами (AND, OR, XOR, сдвиг).'
        },
        category: 'Computer Science',
        provider: 'VisuAlgo',
        embedUrl: 'https://visualgo.net/en/bitmask?mode=embed',
        thumbnailUrl: 'https://visualgo.net/img/gif/bitmask.gif',
        tags: ['algorithms', 'binary', 'bits', 'logic']
    },

    // =========================================================================
    // --- COMPUTER SCIENCE: ROBOTICS & HARDWARE (Wokwi & MakeCode) ---
    // =========================================================================
    {
        id: 'wokwi-arduino',
        title: {
            uz: 'Arduino Simulyatori',
            en: 'Arduino Simulator',
            ru: 'Симулятор Arduino'
        },
        description: {
            uz: 'Brauzerda Arduino Uno, LED, motor va sensorlarni simulyatsiya qiling.',
            en: 'Simulate Arduino Uno, LEDs, motors, and sensors in the browser.',
            ru: 'Симулируйте Arduino Uno, светодиоды, моторы и датчики в браузере.'
        },
        category: 'Computer Science',
        provider: 'Wokwi',
        embedUrl: 'https://wokwi.com/projects/new/arduino-uno?embed=1',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg',
        tags: ['robotics', 'arduino', 'hardware', 'iot', 'wokwi']
    },
    {
        id: 'wokwi-esp32',
        title: {
            uz: 'ESP32 IoT Simulyatori',
            en: 'ESP32 IoT Simulator',
            ru: 'Симулятор ESP32 IoT'
        },
        description: {
            uz: 'IoT loyihalari uchun kuchli ESP32 simulyatsiyasi (WiFi bilan).',
            en: 'Powerful ESP32 simulation for IoT projects (with WiFi).',
            ru: 'Мощная симуляция ESP32 для IoT-проектов (с WiFi).'
        },
        category: 'Computer Science',
        provider: 'Wokwi',
        embedUrl: 'https://wokwi.com/projects/new/esp32?embed=1',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
        tags: ['robotics', 'esp32', 'iot', 'wifi', 'wokwi']
    },
    {
        id: 'wokwi-pico',
        title: {
            uz: 'Raspberry Pi Pico',
            en: 'Raspberry Pi Pico',
            ru: 'Raspberry Pi Pico'
        },
        description: {
            uz: 'RP2040 MicroPython loyihalarini simulyatsiya qiling.',
            en: 'Simulate RP2040 MicroPython projects.',
            ru: 'Симулируйте проекты RP2040 MicroPython.'
        },
        category: 'Computer Science',
        provider: 'Wokwi',
        embedUrl: 'https://wokwi.com/projects/new/pi-pico?embed=1',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/raspberrypi/raspberrypi-original.svg',
        tags: ['robotics', 'raspberry pi', 'pico', 'python', 'wokwi']
    },
    {
        id: 'makecode-microbit',
        title: {
            uz: 'BBC micro:bit',
            en: 'BBC micro:bit',
            ru: 'BBC micro:bit'
        },
        description: {
            uz: 'Micro:bit platasi uchun blokli va Python dasturlash.',
            en: 'Block and Python programming for the micro:bit board.',
            ru: 'Блочное программирование и Python для платы micro:bit.'
        },
        category: 'Computer Science',
        provider: 'MakeCode',
        embedUrl: 'https://makecode.microbit.org/---/docs-embed',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        tags: ['robotics', 'kids', 'blocks', 'hardware']
    },

    // =========================================================================
    // --- COMPUTER SCIENCE: COMPILERS (OneCompiler - More Reliable) ---
    // =========================================================================
    {
        id: 'compiler-python',
        title: {
            uz: 'Python Maydonchasi',
            en: 'Python Playground',
            ru: 'Python Песочница'
        },
        description: {
            uz: 'Python 3.x onlayn interpretatori.',
            en: 'Python 3.x online interpreter.',
            ru: 'Онлайн интерпретатор Python 3.x.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/python',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        tags: ['code', 'python', 'compiler', 'programming']
    },
    {
        id: 'compiler-java',
        title: {
            uz: 'Java Muhiti',
            en: 'Java Environment',
            ru: 'Среда Java'
        },
        description: {
            uz: 'To\'liq Java JDK muhiti.',
            en: 'Full Java JDK environment.',
            ru: 'Полная среда Java JDK.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/java',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
        tags: ['code', 'java', 'compiler', 'programming']
    },
    {
        id: 'compiler-cpp',
        title: {
            uz: 'C++ Kompilyatori',
            en: 'C++ Compiler',
            ru: 'Компилятор C++'
        },
        description: {
            uz: 'Tezkor GCC C++ kompilyatori.',
            en: 'Fast GCC C++ compiler.',
            ru: 'Быстрый компилятор GCC C++.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/cpp',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
        tags: ['code', 'cpp', 'c++', 'compiler']
    },
    {
        id: 'compiler-web',
        title: {
            uz: 'Veb Dasturlash',
            en: 'Web Programming',
            ru: 'Веб-программирование'
        },
        description: {
            uz: 'HTML, CSS va JavaScript maydonchasi.',
            en: 'HTML, CSS, and JavaScript playground.',
            ru: 'Песочница HTML, CSS и JavaScript.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/html',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
        tags: ['code', 'html', 'css', 'js', 'web']
    },
    {
        id: 'compiler-sql',
        title: {
            uz: 'SQL Terminali',
            en: 'SQL Terminal',
            ru: 'SQL Терминал'
        },
        description: {
            uz: 'SQLite ma\'lumotlar bazasi bilan mashq qiling.',
            en: 'Practice with SQLite database.',
            ru: 'Практикуйтесь с базой данных SQLite.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/sqlite',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
        tags: ['code', 'sql', 'database', 'data']
    },

    // --- CHEMISTRY & BIO TOOLS ---
    {
        id: 'ptable',
        title: {
            uz: 'Ptable',
            en: 'Ptable',
            ru: 'Ptable'
        },
        description: {
            uz: 'Interaktiv Davriy Jadval.',
            en: 'Interactive Periodic Table.',
            ru: 'Интерактивная Периодическая Таблица.'
        },
        category: 'Chemistry',
        provider: 'Ptable',
        embedUrl: 'https://ptable.com/?wide=1',
        thumbnailUrl: 'https://ptable.com/Images/periodic%20table.png',
        tags: ['elements', 'periodic']
    },

    // --- PHYSICS & ENGINEERING ---
    {
        id: 'falstad-circuit',
        title: {
            uz: 'CircuitJS',
            en: 'CircuitJS',
            ru: 'CircuitJS'
        },
        description: {
            uz: 'Mukammal elektron sxema simulyatori.',
            en: 'Advanced electronic circuit simulator.',
            ru: 'Продвинутый симулятор электронных схем.'
        },
        category: 'Physics',
        provider: 'Falstad',
        embedUrl: 'https://www.falstad.com/circuit/circuitjs.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
        tags: ['electronics', 'circuit', 'engineering']
    },
    {
        id: 'falstad-ripple',
        title: {
            uz: 'Ripple Tank',
            en: 'Ripple Tank',
            ru: 'Волновая Ванна'
        },
        description: {
            uz: '2D to\'lqin simulyatsiyasi.',
            en: '2D wave simulation.',
            ru: '2D симуляция волн.'
        },
        category: 'Physics',
        provider: 'Falstad',
        embedUrl: 'https://www.falstad.com/ripple/',
        thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
        tags: ['waves', 'interference']
    },

    // --- SPACE & ASTRONOMY ---
    {
        id: 'nasa-eyes',
        title: {
            uz: 'NASA: Eyes on Asteroids',
            en: 'NASA: Eyes on Asteroids',
            ru: 'NASA: Глаза на Астероиды'
        },
        description: {
            uz: 'Koinotning 3D vizualizatsiyasi.',
            en: '3D visualization of the universe.',
            ru: '3D визуализация вселенной.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/asteroids/',
        thumbnailUrl: 'https://eyes.nasa.gov/apps/asteroids/og_img.jpg',
        tags: ['space', 'nasa', 'asteroids']
    },
    {
        id: 'stellarium',
        title: {
            uz: 'Stellarium Web',
            en: 'Stellarium Web',
            ru: 'Stellarium Web'
        },
        description: {
            uz: 'Brauzerdagi realistik planetariy.',
            en: 'Realistic planetarium in the browser.',
            ru: 'Реалистичный планетарий в браузере.'
        },
        category: 'Astronomy',
        provider: 'Stellarium',
        embedUrl: 'https://stellarium-web.org/',
        thumbnailUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=800&q=80',
        tags: ['stars', 'planets', 'space']
    },
    {
        id: 'solar-system',
        title: {
            uz: 'Quyosh Tizimi',
            en: 'Solar System',
            ru: 'Солнечная Система'
        },
        description: {
            uz: 'Quyosh tizimining 3D modeli.',
            en: '3D model of the Solar System.',
            ru: '3D модель Солнечной системы.'
        },
        category: 'Astronomy',
        provider: 'Other',
        embedUrl: 'https://www.solarsystemscope.com/iframe',
        thumbnailUrl: 'https://cdn.mos.cms.futurecdn.net/u7VSZjqkqQJeUDiL2NGsQR-708-80.jpg',
        tags: ['space', 'planets']
    },

    // --- MUSIC & ARTS ---
    {
        id: 'music-lab',
        title: {
            uz: 'Chrome Music Lab',
            en: 'Chrome Music Lab',
            ru: 'Chrome Music Lab'
        },
        description: {
            uz: 'Tovush to\'lqinlari va ritmlarni o\'rganing.',
            en: 'Explore sound waves and rhythms.',
            ru: 'Изучайте звуковые волны и ритмы.'
        },
        category: 'Music & Arts',
        provider: 'Google',
        embedUrl: 'https://musiclab.chromeexperiments.com/Spectrogram/embed',
        thumbnailUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
        tags: ['sound', 'music', 'waves']
    },
    {
        id: 'oscilloscope',
        title: {
            uz: 'Virtual Ossilloskop',
            en: 'Virtual Oscilloscope',
            ru: 'Виртуальный Осциллограф'
        },
        description: {
            uz: 'Tovushni vizualizatsiya qilish.',
            en: 'Visualize sound.',
            ru: 'Визуализация звука.'
        },
        category: 'Music & Arts',
        provider: 'Other',
        embedUrl: 'https://academo.org/demos/virtual-oscilloscope/',
        tags: ['sound', 'physics']
    },

    // --- GEOGEBRA SUITE ---
    {
        id: 'geo-calc',
        title: {
            uz: 'GeoGebra Grafiklari',
            en: 'GeoGebra Graphing',
            ru: 'Графики GeoGebra'
        },
        description: {
            uz: 'Funksiyalarni egri chiziqlar chizish.',
            en: 'Graph functions and curves.',
            ru: 'Стройте графики функций и кривых.'
        },
        category: 'Math',
        provider: 'GeoGebra',
        embedUrl: 'https://www.geogebra.org/calculator',
        thumbnailUrl: 'https://play-lh.googleusercontent.com/dVYoC9N5JMtMpPcs4xJdqOCMvgzG8t4k5wMilnYPQR1_heFJHOzU15kaCgBM-4G7d2Y=w3840-h2160-rw',
        tags: ['algebra', 'calculus', 'plot']
    },
    {
        id: 'geo-geom',
        title: {
            uz: 'GeoGebra Geometriya',
            en: 'GeoGebra Geometry',
            ru: 'Геометрия GeoGebra'
        },
        description: {
            uz: 'Aylanalar, burchaklar va shakllar.',
            en: 'Circles, angles, and shapes.',
            ru: 'Круги, углы и фигуры.'
        },
        category: 'Math',
        provider: 'GeoGebra',
        embedUrl: 'https://www.geogebra.org/geometry',
        thumbnailUrl: 'https://play-lh.googleusercontent.com/dVYoC9N5JMtMpPcs4xJdqOCMvgzG8t4k5wMilnYPQR1_heFJHOzU15kaCgBM-4G7d2Y=w3840-h2160-rw',
        tags: ['shapes', 'euclidean', 'draw']
    },
    {
        id: 'geo-3d',
        title: {
            uz: 'GeoGebra 3D',
            en: 'GeoGebra 3D',
            ru: 'GeoGebra 3D'
        },
        description: {
            uz: '3D sirtlar, sferalar, vektorlar.',
            en: '3D surfaces, spheres, vectors.',
            ru: '3D поверхности, сферы, векторы.'
        },
        category: 'Math',
        provider: 'GeoGebra',
        embedUrl: 'https://www.geogebra.org/3d',
        thumbnailUrl: 'https://play-lh.googleusercontent.com/dVYoC9N5JMtMpPcs4xJdqOCMvgzG8t4k5wMilnYPQR1_heFJHOzU15kaCgBM-4G7d2Y=w3840-h2160-rw',
        tags: ['vectors', 'space', 'z-axis']
    },
    {
        id: 'geo-cas',
        title: {
            uz: 'GeoGebra CAS',
            en: 'GeoGebra CAS',
            ru: 'GeoGebra CAS'
        },
        description: {
            uz: 'Ramziy algebra va tenglamalar.',
            en: 'Symbolic algebra and equations.',
            ru: 'Символьная алгебра и уравнения.'
        },
        category: 'Math',
        provider: 'GeoGebra',
        embedUrl: 'https://www.geogebra.org/cas',
        thumbnailUrl: 'https://play-lh.googleusercontent.com/dVYoC9N5JMtMpPcs4xJdqOCMvgzG8t4k5wMilnYPQR1_heFJHOzU15kaCgBM-4G7d2Y=w3840-h2160-rw',
        tags: ['symbolic', 'solve', 'algebra']
    },
    {
        id: 'geo-prob',
        title: {
            uz: 'GeoGebra Ehtimollik',
            en: 'GeoGebra Probability',
            ru: 'Вероятность GeoGebra'
        },
        description: {
            uz: 'Taqsimotlar va statistika.',
            en: 'Distributions and statistics.',
            ru: 'Распределения и статистика.'
        },
        category: 'Math',
        provider: 'GeoGebra',
        embedUrl: 'https://www.geogebra.org/probability',
        thumbnailUrl: 'https://play-lh.googleusercontent.com/dVYoC9N5JMtMpPcs4xJdqOCMvgzG8t4k5wMilnYPQR1_heFJHOzU15kaCgBM-4G7d2Y=w3840-h2160-rw',
        tags: ['stats', 'math']
    },

    // --- PHYSICS: MOTION & FORCES (PhET) ---
    {
        id: 'forces-motion',
        title: {
            uz: 'Kuch va Harakat',
            en: 'Forces and Motion',
            ru: 'Силы и Движение'
        },
        description: {
            uz: 'Aniq kuch, ishqalanish, tezlanish.',
            en: 'Net force, friction, acceleration.',
            ru: 'Результирующая сила, трение, ускорение.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics-600.png',
        tags: ['newton', 'mechanics']
    },
    {
        id: 'projectile',
        title: {
            uz: 'Snaryad Harakati',
            en: 'Projectile Motion',
            ru: 'Движение Снаряда'
        },
        description: {
            uz: 'Otish, qarshilik, vektorlar.',
            en: 'Launch, resistance, vectors.',
            ru: 'Запуск, сопротивление, векторы.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion-600.png',
        tags: ['kinematics', 'gravity']
    },
    {
        id: 'masses-springs',
        title: {
            uz: 'Massalar va Prujinalar',
            en: 'Masses and Springs',
            ru: 'Массы и Пружины'
        },
        description: {
            uz: 'Guk qonuni, energiya saqlanishi.',
            en: 'Hooke\'s law, energy conservation.',
            ru: 'Закон Гука, сохранение энергии.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs-600.png',
        tags: ['hooke', 'oscillation']
    },
    {
        id: 'pendulum',
        title: {
            uz: 'Mayatnik Laboratoriyasi',
            en: 'Pendulum Lab',
            ru: 'Лаборатория Маятника'
        },
        description: {
            uz: 'Davr, uzunlik, tortishish.',
            en: 'Period, length, gravity.',
            ru: 'Период, длина, гравитация.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab-600.png',
        tags: ['harmonic', 'period']
    },
    {
        id: 'gravity-orbits',
        title: {
            uz: 'Gravitatsiya va Orbitalar',
            en: 'Gravity and Orbits',
            ru: 'Гравитация и Орбиты'
        },
        description: {
            uz: 'Quyosh tizimi, orbital mexanika.',
            en: 'Solar system, orbital mechanics.',
            ru: 'Солнечная система, орбитальная механика.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits-600.png',
        tags: ['space', 'planet']
    },
    {
        id: 'balancing-act',
        title: {
            uz: 'Muvozanat',
            en: 'Balancing Act',
            ru: 'Закон Равновесия'
        },
        description: {
            uz: 'Moment va aylanma muvozanat.',
            en: 'Torque and rotational equilibrium.',
            ru: 'Момент и вращательное равновесие.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/balancing-act/latest/balancing-act-600.png',
        tags: ['torque', 'lever']
    },
    {
        id: 'collisions',
        title: {
            uz: 'To\'qnashuvlar',
            en: 'Collision Lab',
            ru: 'Лаборатория Столкновений'
        },
        description: {
            uz: 'Impuls, elastik to\'qnashuv.',
            en: 'Momentum, elastic collisions.',
            ru: 'Импульс, упругие столкновения.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab-600.png',
        tags: ['momentum', 'impact']
    },
    {
        id: 'energy-skate',
        title: {
            uz: 'Skeyt Park',
            en: 'Energy Skate Park',
            ru: 'Энергетический Скейт-парк'
        },
        description: {
            uz: 'Energiyaning saqlanishi.',
            en: 'Conservation of energy.',
            ru: 'Сохранение энергии.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park-600.png',
        tags: ['kinetic', 'potential']
    },
    {
        id: 'hookes-law',
        title: {
            uz: 'Guk Qonuni',
            en: 'Hooke\'s Law',
            ru: 'Закон Гука'
        },
        description: {
            uz: 'Prujina kuchi va siljishi.',
            en: 'Spring force and displacement.',
            ru: 'Сила пружины и смещение.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/hookes-law/latest/hookes-law_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/hookes-law/latest/hookes-law-600.png',
        tags: ['spring', 'force']
    },
    {
        id: 'gravity-force',
        title: {
            uz: 'Gravitatsiya Kuchi',
            en: 'Gravity Force Lab',
            ru: 'Лаборатория Силы Гравитации'
        },
        description: {
            uz: 'Butun olam tortishish qonuni.',
            en: 'Universal law of gravitation.',
            ru: 'Закон всемирного тяготения.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/gravity-force-lab/latest/gravity-force-lab_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/gravity-force-lab/latest/gravity-force-lab-600.png',
        tags: ['gravity', 'newton']
    },
    {
        id: 'fluid-pressure',
        title: {
            uz: 'Suyuqlik Bosimi',
            en: 'Fluid Pressure',
            ru: 'Давление Жидкости'
        },
        description: {
            uz: 'Bernulli, bosim, oqim.',
            en: 'Bernoulli, pressure, flow.',
            ru: 'Бернулли, давление, поток.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/fluid-pressure-and-flow/latest/fluid-pressure-and-flow_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/fluid-pressure-and-flow/fluid-pressure-and-flow-600.png',
        tags: ['fluid', 'hydraulics']
    },

    // --- PHYSICS: ELECTRICITY & MAGNETISM (PhET) ---
    {
        id: 'circuit-dc',
        title: {
            uz: 'O\'zgarmas Tok Sxemasi',
            en: 'DC Circuit Kit',
            ru: 'Конструктор Цепей (Постоянный Ток)'
        },
        description: {
            uz: 'Sxemalar tuzish, Om qonuni.',
            en: 'Build circuits, Ohm\'s law.',
            ru: 'Сборка схем, закон Ома.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc-600.png',
        tags: ['circuit', 'voltage']
    },
    {
        id: 'circuit-ac',
        title: {
            uz: 'O\'zgaruvchan Tok Sxemasi',
            en: 'AC Circuit Kit',
            ru: 'Конструктор Цепей (Переменный Ток)'
        },
        description: {
            uz: 'AC sxemalar, kondensatorlar.',
            en: 'AC circuits, capacitors.',
            ru: 'Цепи переменного тока, конденсаторы.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-ac/latest/circuit-construction-kit-ac_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-ac/latest/circuit-construction-kit-ac-600.png',
        tags: ['circuit', 'ac']
    },
    {
        id: 'faraday',
        title: {
            uz: 'Faradey Qonuni',
            en: 'Faraday\'s Law',
            ru: 'Закон Фарадея'
        },
        description: {
            uz: 'Induksiya, magnit oqimi.',
            en: 'Induction, magnetic flux.',
            ru: 'Индукция, магнитный поток.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/faradays-law/latest/faradays-law-600.png',
        tags: ['magnet', 'induction']
    },
    {
        id: 'charges',
        title: {
            uz: 'Zaryadlar va Maydonlar',
            en: 'Charges and Fields',
            ru: 'Заряды и Поля'
        },
        description: {
            uz: 'Elektr maydon chiziqlari.',
            en: 'Electric field lines.',
            ru: 'Линии электрического поля.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields-600.png',
        tags: ['electrostatics', 'field']
    },
    {
        id: 'balloons',
        title: {
            uz: 'Sharlar va Statika',
            en: 'Balloons and Static',
            ru: 'Шары и Статическое Электричество'
        },
        description: {
            uz: 'Statik zaryad, qutblanish.',
            en: 'Static charge, polarization.',
            ru: 'Статический заряд, поляризация.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity-600.png',
        tags: ['static', 'charge']
    },
    {
        id: 'resistance',
        title: {
            uz: 'O\'tkazgich Qarshiligi',
            en: 'Resistance in a Wire',
            ru: 'Сопротивление Проводника'
        },
        description: {
            uz: 'Solishirma qarshilik, uzunlik.',
            en: 'Resistivity, length.',
            ru: 'Удельное сопротивление, длина.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/resistance-in-a-wire/latest/resistance-in-a-wire_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/resistance-in-a-wire/latest/resistance-in-a-wire-600.png',
        tags: ['ohm', 'resistor']
    },
    {
        id: 'ohms-law',
        title: {
            uz: 'Om Qonuni',
            en: 'Ohm\'s Law',
            ru: 'Закон Ома'
        },
        description: {
            uz: 'V=IR munosabatini ko\'rish.',
            en: 'Visualize V=IR relation.',
            ru: 'Визуализация соотношения V=IR.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/ohms-law/latest/ohms-law-600.png',
        tags: ['voltage', 'current']
    },
    {
        id: 'capacitor',
        title: {
            uz: 'Kondensator Laboratoriyasi',
            en: 'Capacitor Lab',
            ru: 'Лаборатория Конденсаторов'
        },
        description: {
            uz: 'Plastinka yuzasi, masofa.',
            en: 'Plate area, distance.',
            ru: 'Площадь пластин, расстояние.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/capacitor-lab-basics/latest/capacitor-lab-basics_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/capacitor-lab-basics/latest/capacitor-lab-basics-600.png',
        tags: ['electronics', 'storage']
    },
    {
        id: 'coulombs',
        title: {
            uz: 'Kulon Qonuni',
            en: 'Coulomb\'s Law',
            ru: 'Закон Кулона'
        },
        description: {
            uz: 'Zaryadlar orasidagi kuch.',
            en: 'Force between charges.',
            ru: 'Сила взаимодействия зарядов.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/coulombs-law/latest/coulombs-law_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/coulombs-law/latest/coulombs-law-600.png',
        tags: ['force', 'charge']
    },

    // --- PHYSICS: WAVES, LIGHT & SOUND (PhET) ---
    {
        id: 'waves-intro',
        title: {
            uz: 'To\'lqinlarga Kirish',
            en: 'Waves Intro',
            ru: 'Введение в Волны'
        },
        description: {
            uz: 'Tovush, suv va yorug\'lik to\'lqinlari.',
            en: 'Sound, water, and light waves.',
            ru: 'Звуковые, водные и световые волны.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/waves-intro/latest/waves-intro-600.png',
        tags: ['wave', 'frequency']
    },
    {
        id: 'wave-interference',
        title: {
            uz: 'To\'lqin Interferensiyasi',
            en: 'Wave Interference',
            ru: 'Интерференция Волн'
        },
        description: {
            uz: 'Interferensiya, difraksiya.',
            en: 'Interference, diffraction.',
            ru: 'Интерференция, дифракция.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference-600.png',
        tags: ['optics', 'quantum']
    },
    {
        id: 'bending-light',
        title: {
            uz: 'Yorug\'likning Sinishi',
            en: 'Bending Light',
            ru: 'Преломление Света'
        },
        description: {
            uz: 'Sinish, prizmalar, linzalar.',
            en: 'Refraction, prisms, lenses.',
            ru: 'Преломление, призмы, линзы.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/bending-light/latest/bending-light_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/bending-light/latest/bending-light-600.png',
        tags: ['optics', 'snell']
    },
    {
        id: 'color-vision',
        title: {
            uz: 'Rang Ko\'rish',
            en: 'Color Vision',
            ru: 'Цветовое Зрение'
        },
        description: {
            uz: 'RGB aralashmasi, rang idroki.',
            en: 'RGB mixing, color perception.',
            ru: 'Смешивание RGB, восприятие цвета.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/color-vision/latest/color-vision_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/color-vision/latest/color-vision-600.png',
        tags: ['optics', 'color']
    },
    {
        id: 'geo-optics',
        title: {
            uz: 'Geometrik Optika',
            en: 'Geometric Optics',
            ru: 'Геометрическая Оптика'
        },
        description: {
            uz: 'Linzalar, ko\'zgular, fokus.',
            en: 'Lenses, mirrors, focus.',
            ru: 'Линзы, зеркала, фокус.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/geometric-optics/latest/geometric-optics_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/geometric-optics/latest/geometric-optics-600.png',
        tags: ['lens', 'mirror']
    },
    {
        id: 'sound-waves',
        title: {
            uz: 'Tovush To\'lqinlari',
            en: 'Sound Waves',
            ru: 'Звуковые Волны'
        },
        description: {
            uz: 'Bosim to\'lqinlari, interferensiya.',
            en: 'Pressure waves, interference.',
            ru: 'Волны давления, интерференция.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/sound-waves/latest/sound-waves_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/sound-waves/latest/sound-waves-600.png',
        tags: ['audio', 'sound']
    },
    {
        id: 'fourier',
        title: {
            uz: 'Furye To\'lqinlari',
            en: 'Fourier: Making Waves',
            ru: 'Фурье: Создание Волн'
        },
        description: {
            uz: 'Garmonikalar va to\'lqin qo\'shish.',
            en: 'Harmonics and wave addition.',
            ru: 'Гармоники и сложение волн.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/fourier-making-waves/latest/fourier-making-waves_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/fourier-making-waves/latest/fourier-making-waves-600.png',
        tags: ['math', 'harmonics']
    },

    // --- PHYSICS: QUANTUM & THERMO (PhET) ---
    {
        id: 'blackbody',
        title: {
            uz: 'Mutlaq Qora Jism',
            en: 'Blackbody Spectrum',
            ru: 'Спектр Абсолютно Черного Тела'
        },
        description: {
            uz: 'Temperatura va yorug\'lik rangi.',
            en: 'Temperature and light color.',
            ru: 'Температура и цвет света.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/blackbody-spectrum/latest/blackbody-spectrum_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/blackbody-spectrum/latest/blackbody-spectrum-600.png',
        tags: ['quantum', 'thermo']
    },
    {
        id: 'photoelectric',
        title: {
            uz: 'Fotoelektr Effekt',
            en: 'Photoelectric Effect',
            ru: 'Фотоэлектрический Эффект'
        },
        description: {
            uz: 'Fotonlar, elektronlar, kuchlanish.',
            en: 'Photons, electrons, voltage.',
            ru: 'Фотоны, электроны, напряжение.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/photoelectric/latest/photoelectric_en.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
        tags: ['quantum', 'einstein']
    },
    {
        id: 'rutherford',
        title: {
            uz: 'Rezerford Tajribasi',
            en: 'Rutherford Scattering',
            ru: 'Рассеяние Резерфорда'
        },
        description: {
            uz: 'Atom yadrosining kashf etilishi.',
            en: 'Discovery of the atomic nucleus.',
            ru: 'Открытие атомного ядра.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering-600.png',
        tags: ['atom', 'nucleus']
    },
    {
        id: 'models-atom',
        title: {
            uz: 'Vodorod Atomi',
            en: 'Hydrogen Atom Models',
            ru: 'Модели Атома Водорода'
        },
        description: {
            uz: 'Bor, De Broyl, Shredinger.',
            en: 'Bohr, De Broglie, Schrödinger.',
            ru: 'Бор, Де Бройль, Шрёдингер.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/models-of-the-hydrogen-atom/latest/models-of-the-hydrogen-atom_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/models-of-the-hydrogen-atom/latest/models-of-the-hydrogen-atom-600.png',
        tags: ['quantum', 'atom']
    },
    {
        id: 'gas-intro',
        title: {
            uz: 'Gazlarga Kirish',
            en: 'Gases Intro',
            ru: 'Введение в Газы'
        },
        description: {
            uz: 'Bosim, hajm, temperatura.',
            en: 'Pressure, volume, temperature.',
            ru: 'Давление, объем, температура.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/gases-intro/latest/gases-intro_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/gases-intro/latest/gases-intro-600.png',
        tags: ['thermo', 'gas']
    },
    {
        id: 'gas-prop',
        title: {
            uz: 'Gaz Xossalari',
            en: 'Gas Properties',
            ru: 'Свойства Газа'
        },
        description: {
            uz: 'Ideal gaz qonuni simulyatsiyasi.',
            en: 'Ideal gas law simulation.',
            ru: 'Симуляция закона идеального газа.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties-600.png',
        tags: ['thermo', 'entropy']
    },

    // --- CHEMISTRY (PhET) ---
    {
        id: 'build-atom',
        title: {
            uz: 'Atom Yasash',
            en: 'Build an Atom',
            ru: 'Собери Атом'
        },
        description: {
            uz: 'Protonlar, neytronlar, elektronlar.',
            en: 'Protons, neutrons, electrons.',
            ru: 'Протоны, нейтроны, электроны.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom-600.png',
        tags: ['atom', 'periodic']
    },
    {
        id: 'isotopes',
        title: {
            uz: 'Izotoplar',
            en: 'Isotopes and Atomic Mass',
            ru: 'Изотопы и Атомная Масса'
        },
        description: {
            uz: 'Barqarorlik va atom massasi.',
            en: 'Stability and atomic mass.',
            ru: 'Стабильность и атомная масса.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/isotopes-and-atomic-mass/latest/isotopes-and-atomic-mass_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/isotopes-and-atomic-mass/latest/isotopes-and-atomic-mass-600.png',
        tags: ['nuclear', 'decay']
    },
    {
        id: 'molecule-shapes',
        title: {
            uz: 'Molekula Shakllari',
            en: 'Molecule Shapes',
            ru: 'Формы Молекул'
        },
        description: {
            uz: 'VSEPR nazariyasi, 3D bog\'lar.',
            en: 'VSEPR theory, 3D bonds.',
            ru: 'Теория VSEPR, 3D связи.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/molecule-shapes/latest/molecule-shapes_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/molecule-shapes/latest/molecule-shapes-600.png',
        tags: ['bond', 'geometry']
    },
    {
        id: 'molecule-polar',
        title: {
            uz: 'Molekula Qutblanishi',
            en: 'Molecule Polarity',
            ru: 'Полярность Молекул'
        },
        description: {
            uz: 'Elektr manfiylik va dipollar.',
            en: 'Electronegativity and dipoles.',
            ru: 'Электроотрицательность и диполи.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/molecule-polarity/latest/molecule-polarity_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/molecule-polarity/latest/molecule-polarity-600.png',
        tags: ['bond', 'dipole']
    },
    {
        id: 'states-matter',
        title: {
            uz: 'Modda Holatlari',
            en: 'States of Matter',
            ru: 'Состояния Вещества'
        },
        description: {
            uz: 'Fazaviy o\'zgarishlar.',
            en: 'Phase changes.',
            ru: 'Фазовые переходы.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter-600.png',
        tags: ['phase', 'heat']
    },
    {
        id: 'reactants',
        title: {
            uz: 'Reagentlar va Mahsulotlar',
            en: 'Reactants and Products',
            ru: 'Реагенты и Продукты'
        },
        description: {
            uz: 'Stexiometriya asoslari.',
            en: 'Basics of stoichiometry.',
            ru: 'Основы стехиометрии.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/reactants-products-and-leftovers/latest/reactants-products-and-leftovers_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/reactants-products-and-leftovers/latest/reactants-products-and-leftovers-600.png',
        tags: ['reaction', 'balance']
    },
    {
        id: 'ph-scale',
        title: {
            uz: 'pH Shkalasi',
            en: 'pH Scale',
            ru: 'Шкала pH'
        },
        description: {
            uz: 'Kislotalar, asoslar, suyultirish.',
            en: 'Acids, bases, dilution.',
            ru: 'Кислоты, основания, разбавление.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/ph-scale/latest/ph-scale-600.png',
        tags: ['acid', 'base']
    },
    {
        id: 'acid-base',
        title: {
            uz: 'Kislota-Asos Eritmalari',
            en: 'Acid-Base Solutions',
            ru: 'Кислотно-Основные Растворы'
        },
        description: {
            uz: 'Kuchli va kuchsiz kislotalar.',
            en: 'Strong and weak acids.',
            ru: 'Сильные и слабые кислоты.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/acid-base-solutions/latest/acid-base-solutions-600.png',
        tags: ['conductivity', 'ions']
    },
    // =========================================================================
    // --- BIOLOGY & LIFE SCIENCES (PhET) ---
    // =========================================================================
    {
        id: 'bio-natural-selection',
        title: {
            uz: 'Tabiiy Tanlanish',
            en: 'Natural Selection',
            ru: 'Естественный Отбор'
        },
        description: {
            uz: 'Evolyutsiya, mutatsiyalar va omon qolish.',
            en: 'Evolution, mutations, and survival.',
            ru: 'Эволюция, мутации и выживание.'
        },
        category: 'Biology',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/natural-selection/latest/natural-selection_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/natural-selection/latest/natural-selection-600.png',
        tags: ['evolution', 'biology', 'genetics']
    },
    {
        id: 'bio-neuron',
        title: {
            uz: 'Neuron',
            en: 'Neuron',
            ru: 'Нейрон'
        },
        description: {
            uz: 'Nerv impulslarining tarqalishi.',
            en: 'Propagation of nerve impulses.',
            ru: 'Распространение нервных импульсов.'
        },
        category: 'Biology',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/neuron/latest/neuron_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/neuron/latest/neuron-600.png',
        tags: ['brain', 'nervous system', 'cells']
    },
    {
        id: 'bio-gene-expression',
        title: {
            uz: 'Gen Ifodalanish Asoslari',
            en: 'Gene Expression Essentials',
            ru: 'Основы Экспрессии Генов'
        },
        description: {
            uz: 'DNKdan oqsil sintezigacha bo\'lgan jarayon.',
            en: 'The process from DNA to protein synthesis.',
            ru: 'Процесс от ДНК до синтеза белка.'
        },
        category: 'Biology',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/gene-expression-essentials/latest/gene-expression-essentials_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/gene-expression-essentials/latest/gene-expression-essentials-600.png',
        tags: ['dna', 'rna', 'protein', 'genetics']
    },
    // =========================================================================
    // --- EARTH SCIENCE & GEOGRAPHY (PhET & NASA) ---
    // =========================================================================
    {
        id: 'earth-plate-tectonics',
        title: {
            uz: 'Plitalar Tektonikasi',
            en: 'Plate Tectonics',
            ru: 'Тектоника Плит'
        },
        description: {
            uz: 'Yer qobig\'ining harakati va zilzilalar.',
            en: 'Crustal movement and earthquakes.',
            ru: 'Движение земной коры и землетрясения.'
        },
        category: 'Earth Science',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/plate-tectonics/latest/plate-tectonics_en.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        tags: ['geology', 'earthquakes', 'volcanoes']
    },
    {
        id: 'earth-greenhouse',
        title: {
            uz: 'Issiqxona Effekti',
            en: 'Greenhouse Effect',
            ru: 'Парниковый Эффект'
        },
        description: {
            uz: 'Atmosfera va iqlim o\'zgarishi.',
            en: 'Atmosphere and climate change.',
            ru: 'Атмосфера и изменение климата.'
        },
        category: 'Earth Science',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/greenhouse-effect/latest/greenhouse-effect_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/greenhouse-effect/latest/greenhouse-effect-600.png',
        tags: ['climate', 'global warming', 'atmosphere']
    },
    {
        id: 'nasa-eyes-earth',
        title: {
            uz: 'NASA: Yer Ko\'rinishi',
            en: 'NASA Eyes on Earth',
            ru: 'NASA: Вид на Землю'
        },
        description: {
            uz: 'Yerning sun\'iy yo\'ldosh orqali real vaqtdagi vizualizatsiyasi.',
            en: 'Real-time visualization of Earth via satellite.',
            ru: 'Визуализация Земли через спутник в реальном времени.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/earth/?embed=true',
        thumbnailUrl: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=800&q=80',
        tags: ['earth', 'nasa', 'satellites', 'climate']
    },
    {
        id: 'nasa-eyes-exoplanets',
        title: {
            uz: 'NASA: Ekzosayyora Olami',
            en: 'NASA Eyes on Exoplanets',
            ru: 'NASA: Мир Экзопланет'
        },
        description: {
            uz: 'Boshqa yulduzlar atrofidagi sayyoralarni o\'rganing.',
            en: 'Explore planets orbiting other stars.',
            ru: 'Исследуйте планеты, вращающиеся вокруг других звезд.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/exoplanets/?embed=true',
        thumbnailUrl: 'https://images.unsplash.com/photo-1630839437035-dac17da580d0?auto=format&fit=crop&w=800&q=80',
        tags: ['space', 'nasa', 'exoplanets', 'astronomy']
    },
    {
        id: 'nasa-dsn-now',
        title: {
            uz: 'NASA: DSN Now',
            en: 'NASA: DSN Now',
            ru: 'NASA: DSN Now'
        },
        description: {
            uz: 'Chuqur koinot bilan aloqa tarmog\'ini real vaqtda kuzating.',
            en: 'Monitor the Deep Space Network in real-time.',
            ru: 'Следите за сетью дальней космической связи в реальном времени.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/dsn-now/dsn.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=800&q=80',
        tags: ['space', 'nasa', 'communication', 'deep space']
    },
    {
        id: 'nasa-mro',
        title: {
            uz: 'Mars Reconnaissance Orbiter',
            en: 'Mars Reconnaissance Orbiter',
            ru: 'Mars Reconnaissance Orbiter'
        },
        description: {
            uz: 'Mars orbitasidagi MRO missiyasining 3D modeli.',
            en: '3D model of the MRO mission in Mars orbit.',
            ru: '3D-модель миссии MRO на орбите Марса.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/mrn/',
        thumbnailUrl: 'https://cdn.uanews.arizona.edu/s3fs-public/styles/az_large/public/2024-04/MRO_0.jpg.webp?VersionId=Fi1eSdgDVVHD8pQUjyz09Y1ev2g0tZGI&itok=cwFEPMLt',
        tags: ['space', 'nasa', 'mars', 'orbit']
    },
    {
        id: 'nasa-solar-system',
        title: {
            uz: 'Quyosh Tizimi: NASA Eyes',
            en: 'Solar System: NASA Eyes',
            ru: 'Солнечная Система: NASA Eyes'
        },
        description: {
            uz: 'Quyosh tizimining to\'liq 3D simulyatsiyasi.',
            en: 'Full 3D simulation of the Solar System.',
            ru: 'Полная 3D симуляция Солнечной системы.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/solar-system/?embed=true',
        thumbnailUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80',
        tags: ['space', 'nasa', 'planets', 'solar system']
    },
    {
        id: 'nasa-mars-2020',
        title: {
            uz: 'Mars 2020: Perseverance',
            en: 'Mars 2020: Perseverance',
            ru: 'Марс 2020: Perseverance'
        },
        description: {
            uz: 'Perseverance roverining Marsdagi missiyasi.',
            en: 'Perseverance rover\'s mission on Mars.',
            ru: 'Миссия марсохода Perseverance на Марсе.'
        },
        category: 'Astronomy',
        provider: 'NASA',
        embedUrl: 'https://eyes.nasa.gov/apps/mars2020/#/home',
        thumbnailUrl: 'https://news.berkeley.edu/wp-content/uploads/2021/03/rovercache750px.jpg',
        tags: ['space', 'nasa', 'mars', 'rover']
    },
    // =========================================================================
    // --- MATH & STATISTICS (PhET) ---
    // =========================================================================
    {
        id: 'math-graphing-quadratics',
        title: {
            uz: 'Kvadrat Funksiyalar',
            en: 'Graphing Quadratics',
            ru: 'Графики Квадратичных Функций'
        },
        description: {
            uz: 'Parabolalar va ularning koeffitsiyentlari.',
            en: 'Parabolas and their coefficients.',
            ru: 'Параболы и их коэффициенты.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/graphing-quadratics/latest/graphing-quadratics_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/graphing-quadratics/latest/graphing-quadratics-600.png',
        tags: ['algebra', 'parabola', 'functions']
    },
    {
        id: 'math-unit-circle',
        title: {
            uz: 'Birlik Aylana',
            en: 'Unit Circle',
            ru: 'Тригонометрический Круг'
        },
        description: {
            uz: 'Sinus, kosinus va trigonometriya asoslari.',
            en: 'Sine, cosine, and trigonometry basics.',
            ru: 'Синус, косинус и основы тригонометрии.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/unit-circle/latest/unit-circle_en.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
        tags: ['trigonometry', 'sine', 'cosine', 'circle']
    },
    {
        id: 'math-fractions-intro',
        title: {
            uz: 'Kasrlarga Kirish',
            en: 'Fractions Intro',
            ru: 'Введение в Дроби'
        },
        description: {
            uz: 'Kasrlarni vizual tushunish va taqqoslash.',
            en: 'Visual understanding and comparison of fractions.',
            ru: 'Визуальное понимание и сравнение дробей.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro-600.png',
        tags: ['fractions', 'numbers', 'elementary']
    },
    {
        id: 'math-area-builder',
        title: {
            uz: 'Yuzani Hisoblash Muhiti',
            en: 'Area Builder',
            ru: 'Построитель Площади'
        },
        description: {
            uz: 'Yuza va perimetrni shakllar orqali o\'rganish.',
            en: 'Learn area and perimeter through shapes.',
            ru: 'Изучайте площадь и периметр через фигуры.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/area-builder/latest/area-builder_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/area-builder/latest/area-builder-600.png',
        tags: ['geometry', 'area', 'perimeter']
    },
    // =========================================================================
    // --- ADDITIONAL CHEMISTRY (PhET) ---
    // =========================================================================
    {
        id: 'chem-molarity',
        title: {
            uz: 'Molyarlik',
            en: 'Molarity',
            ru: 'Молярность'
        },
        description: {
            uz: 'Eritmalar konsentratsiyasi va hajmi.',
            en: 'Solution concentration and volume.',
            ru: 'Концентрация и объем растворов.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/molarity/latest/molarity_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/molarity/latest/molarity-600.png',
        tags: ['solutions', 'moles', 'chemistry']
    },
    {
        id: 'chem-concentration',
        title: {
            uz: 'Konsentratsiya',
            en: 'Concentration',
            ru: 'Концентрация'
        },
        description: {
            uz: 'Eritmalarni tayyorlash va tahlil qilish.',
            en: 'Preparation and analysis of solutions.',
            ru: 'Приготовление и анализ растворов.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/concentration/latest/concentration_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/concentration/latest/concentration-600.png',
        tags: ['solubility', 'concentration', 'chemistry']
    },
    {
        id: 'chem-beers-law',
        title: {
            uz: 'Beer Qonuni',
            en: 'Beer\'s Law Lab',
            ru: 'Закон Бугера — Ламберта — Бера'
        },
        description: {
            uz: 'Yorug\'lik yutilishi va konsentratsiya.',
            en: 'Light absorption and concentration.',
            ru: 'Поглощение света и концентрация.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/beers-law-lab/latest/beers-law-lab_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/beers-law-lab/latest/beers-law-lab-600.png',
        tags: ['optics', 'chemistry', 'absorption']
    },
    {
        id: 'chem-balancing-equations',
        title: {
            uz: 'Kimyoviy Tenglamalar',
            en: 'Balancing Chemical Equations',
            ru: 'Балансировка Химических Уравнений'
        },
        description: {
            uz: 'Reaksiyalarni muvozanatlashni o\'rganing.',
            en: 'Learn to balance chemical reactions.',
            ru: 'Научитесь балансировать химические реакции.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/balancing-chemical-equations/latest/balancing-chemical-equations_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/balancing-chemical-equations/latest/balancing-chemical-equations-600.png',
        tags: ['reactions', 'stoichiometry', 'chemistry']
    },
    // =========================================================================
    // --- MORE COMPUTER SCIENCE COMPILERS (OneCompiler) ---
    // =========================================================================
    {
        id: 'compiler-c',
        title: {
            uz: 'C Kompilyatori',
            en: 'C Compiler',
            ru: 'Компилятор C'
        },
        description: {
            uz: 'C tilida dasturlash muhiti.',
            en: 'C programming environment.',
            ru: 'Среда программирования C.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/c',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',
        tags: ['code', 'c', 'programming', 'compiler']
    },
    {
        id: 'compiler-php',
        title: {
            uz: 'PHP Muhiti',
            en: 'PHP Environment',
            ru: 'Среда PHP'
        },
        description: {
            uz: 'Veb server-side dasturlash.',
            en: 'Web server-side programming.',
            ru: 'Серверное веб-программирование.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/php',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
        tags: ['code', 'php', 'backend', 'web']
    },
    {
        id: 'compiler-ruby',
        title: {
            uz: 'Ruby Kompilyatori',
            en: 'Ruby Compiler',
            ru: 'Компилятор Ruby'
        },
        description: {
            uz: 'Ruby tilida kod yozish.',
            en: 'Coding in Ruby.',
            ru: 'Написание кода на Ruby.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/ruby',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ruby/ruby-original.svg',
        tags: ['code', 'ruby', 'programming']
    },
    {
        id: 'compiler-go',
        title: {
            uz: 'Go (Golang)',
            en: 'Go (Golang)',
            ru: 'Go (Golang)'
        },
        description: {
            uz: 'Google tomonidan yaratilgan Go tili.',
            en: 'Go language created by Google.',
            ru: 'Язык Go, созданный Google.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/go',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg',
        tags: ['code', 'go', 'golang', 'backend']
    },
    {
        id: 'compiler-rust',
        title: {
            uz: 'Rust Muhiti',
            en: 'Rust Environment',
            ru: 'Среда Rust'
        },
        description: {
            uz: 'Xavfsiz va tezkor Rust tili.',
            en: 'Safe and fast Rust language.',
            ru: 'Безопасный и быстрый язык Rust.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/rust',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg',
        tags: ['code', 'rust', 'programming', 'memory-safe']
    },
    {
        id: 'compiler-nodejs',
        title: {
            uz: 'Node.js Terminali',
            en: 'Node.js Terminal',
            ru: 'Node.js Терминал'
        },
        description: {
            uz: 'V8 dvigateli asosidagi JS muhiti.',
            en: 'JS environment based on V8 engine.',
            ru: 'JS-среда на базе движка V8.'
        },
        category: 'Computer Science',
        provider: 'OneCompiler',
        embedUrl: 'https://onecompiler.com/embed/nodejs',
        thumbnailUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
        tags: ['code', 'javascript', 'nodejs', 'backend']
    },
    // =========================================================================
    // --- PHYSICS: ADDITIONAL (PhET) ---
    // =========================================================================
    {
        id: 'phys-friction',
        title: {
            uz: 'Ishqalanish',
            en: 'Friction',
            ru: 'Трение'
        },
        description: {
            uz: 'Molekulyar darajadagi ishqalanish va issiqlik.',
            en: 'Friction and heat at the molecular level.',
            ru: 'Трение и тепло на молекулярном уровне.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/friction/latest/friction_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/friction/latest/friction-600.png',
        tags: ['heat', 'molecules', 'motion']
    },
    {
        id: 'phys-john-travoltage',
        title: {
            uz: 'Jon Travoltaj',
            en: 'John Travoltage',
            ru: 'Джон Травольтаж'
        },
        description: {
            uz: 'Statik elektr tokining qiziqarli namoyishi.',
            en: 'A fun demonstration of static electricity.',
            ru: 'Забавная демонстрация статического электричества.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/john-travoltage/latest/john-travoltage_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/john-travoltage/latest/john-travoltage-600.png',
        tags: ['static', 'electricity', 'physics']
    },
    {
        id: 'phys-wave-on-string',
        title: {
            uz: 'Ipning Tebranishi',
            en: 'Wave on a String',
            ru: 'Волна в Нити'
        },
        description: {
            uz: 'Amplituda, chastota va taranglik.',
            en: 'Amplitude, frequency, and tension.',
            ru: 'Амплитуда, частота и натяжение.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/wave-on-a-string/latest/wave-on-a-string_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/wave-on-a-string/latest/wave-on-a-string-600.png',
        tags: ['waves', 'oscillation', 'sound']
    },
    {
        id: 'phys-energy-skate-basics',
        title: {
            uz: 'Skeyt-Park: Asoslar',
            en: 'Energy Skate Park: Basics',
            ru: 'Энергетический Скейт-парк: Основы'
        },
        description: {
            uz: 'Kinetik va potentsial energiya muvozanati.',
            en: 'Balance of kinetic and potential energy.',
            ru: 'Баланс кинетической и потенциальной энергии.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics-600.png',
        tags: ['energy', 'mechanics', 'potential']
    },
    {
        id: 'phys-under-pressure',
        title: {
            uz: 'Bosim Ostida',
            en: 'Under Pressure',
            ru: 'Под Давлением'
        },
        description: {
            uz: 'Suv va havo bosimini o\'rganing.',
            en: 'Explore water and air pressure.',
            ru: 'Изучите давление воды и воздуха.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/under-pressure/latest/under-pressure_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/under-pressure/latest/under-pressure-600.png',
        tags: ['fluids', 'pressure', 'density']
    },
    // =========================================================================
    // --- MATH: ADDITIONAL (PhET) ---
    // =========================================================================
    {
        id: 'math-proportion-playground',
        title: {
            uz: 'Proporsiya Maydonchasi',
            en: 'Proportion Playground',
            ru: 'Площадка Пропорций'
        },
        description: {
            uz: 'Proporsiyalar va nisbatlarni tushunish.',
            en: 'Understanding proportions and ratios.',
            ru: 'Понимание пропорций и отношений.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/proportion-playground/latest/proportion-playground_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/proportion-playground/latest/proportion-playground-600.png',
        tags: ['fractions', 'ratios', 'comparison']
    },
    {
        id: 'math-unit-rates',
        title: {
            uz: 'Birlik Nisbatlar',
            en: 'Unit Rates',
            ru: 'Единичные Ставки'
        },
        description: {
            uz: 'Narx, tezlik va boshqa nisbatlarni hisoblash.',
            en: 'Calculate price, speed, and other ratios.',
            ru: 'Расчет цены, скорости и других коэффициентов.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/unit-rates/latest/unit-rates_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/unit-rates/latest/unit-rates-600.png',
        tags: ['math', 'ratio', 'shopping']
    },
    {
        id: 'math-trig-tour',
        title: {
            uz: 'Trigonometriya Sayohati',
            en: 'Trig Tour',
            ru: 'Тригонометрический Тур'
        },
        description: {
            uz: 'Burchaklar va trigonometrik funksiyalar vizualizatsiyasi.',
            en: 'Visualization of angles and trigonometric functions.',
            ru: 'Визуализация углов и тригонометрических функций.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/trig-tour/latest/trig-tour_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/trig-tour/latest/trig-tour-600.png',
        tags: ['trigonometry', 'sine', 'cosine', 'tangent']
    },
    {
        id: 'math-regression',
        title: {
            uz: 'Regressiya Tahlili',
            en: 'Least-Squares Regression',
            ru: 'Регрессионный Анализ'
        },
        description: {
            uz: 'Ma\'lumotlar to\'plami uchun eng mos chiziqni topish.',
            en: 'Find the best fit line for a dataset.',
            ru: 'Поиск линии наилучшего соответствия для набора данных.'
        },
        category: 'Math',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/least-squares-regression/latest/least-squares-regression_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/least-squares-regression/latest/least-squares-regression-600.png',
        tags: ['statistics', 'graph', 'data science']
    },
    // =========================================================================
    // --- ADDITIONAL HIGH-QUALITY SIMS (PhET) ---
    // =========================================================================

    {
        id: 'phys-nuclear-fission',
        title: {
            uz: 'Yadro Bo\'linishi',
            en: 'Nuclear Fission',
            ru: 'Деление Ядра'
        },
        description: {
            uz: 'Zanjirli reaksiya va atom energiyasi.',
            en: 'Chain reaction and atomic energy.',
            ru: 'Цепная реакция и атомная энергия.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/nuclear-fission/latest/nuclear-fission_en.html',
        thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
        tags: ['nuclear', 'energy', 'atoms']
    },
    {
        id: 'phys-molecules-light',
        title: {
            uz: 'Molekulalar va Yorug\'lik',
            en: 'Molecules and Light',
            ru: 'Молекулы и Свет'
        },
        description: {
            uz: 'Fotonlarning molekulalarga ta\'siri.',
            en: 'Impact of photons on molecules.',
            ru: 'Влияние фотонов на молекулы.'
        },
        category: 'Physics',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/molecules-and-light/latest/molecules-and-light_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/molecules-and-light/latest/molecules-and-light-600.png',
        tags: ['optics', 'chemistry', 'photons']
    },
    {
        id: 'chem-atomic-interactions',
        title: {
            uz: 'Atomlararo Ta\'sir',
            en: 'Atomic Interactions',
            ru: 'Атомные Взаимодействия'
        },
        description: {
            uz: 'Van-der-Vaals kuchlari va bog\'lanish.',
            en: 'Van der Waals forces and bonding.',
            ru: 'Силы Ван-дер-Ваальса и связи.'
        },
        category: 'Chemistry',
        provider: 'PhET',
        embedUrl: 'https://phet.colorado.edu/sims/html/atomic-interactions/latest/atomic-interactions_en.html',
        thumbnailUrl: 'https://phet.colorado.edu/sims/html/atomic-interactions/latest/atomic-interactions-600.png',
        tags: ['atoms', 'bonding', 'potential energy']
    },
    // =========================================================================
    // --- 3D INTERACTIVE MODELS (Sketchfab) ---
    // =========================================================================
    {
        id: 'sf-heart-anim',
        title: {
            uz: 'Uruvchi Yurak (Animatsiya)',
            en: 'Beating Heart (Animated)',
            ru: 'Бьющееся Сердце (Анимация)'
        },
        description: {
            uz: 'Inson yuragining 3D anatomik va animatsiyali modeli.',
            en: '3D anatomical and animated model of the human heart.',
            ru: 'Анатомическая 3D анимированная модель человеческого сердца.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/bc5ecf321102492ea064579852f39479/embed?autostart=1&ui_controls=1&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=1&ui_watermark_link=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/bc5ecf321102492ea064579852f39479/thumbnails/9fc61d9cdb7c4422bbcb8f162caf12e4/37ce4dfc699c4d1aa0c9370de71420c6.jpeg',
        tags: ['biology', 'anatomy', 'heart', '3d', 'animated']
    },
    {
        id: 'sf-dna-anim',
        title: {
            uz: 'DNK Tuzilishi (Animatsiya)',
            en: 'DNA Structure (Animated)',
            ru: 'Структура ДНК (Анимация)'
        },
        description: {
            uz: 'DNK spirali yirtilishining 3D animatsiyasi.',
            en: '3D animation of a DNA helix unwinding.',
            ru: '3D анимация раскручивающейся спирали ДНК.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/d060d2b42c5641c0917c84d39b08ba3f/embed?autostart=1&ui_controls=1&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=1&ui_watermark_link=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/d060d2b42c5641c0917c84d39b08ba3f/thumbnails/dd8713b1dfac499ca982bc916e0553f8/66f7edd1eded45e6ba000bbf6a5af092.jpeg',
        tags: ['biology', 'dna', 'genetics', '3d', 'animated']
    },
    {
        id: 'sf-earth-core',
        title: {
            uz: 'Yerning Ichki Tuzilishi',
            en: 'Earth Internal Structure',
            ru: 'Внутренняя Структура Земли'
        },
        description: {
            uz: 'Yer sayyorasi qatlamlarining (yadro, mantiya) 3D modeli.',
            en: '3D model of Earth layers (core, mantle).',
            ru: '3D модель слоев Земли (ядро, мантия).'
        },
        category: 'Earth Science',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/dc77a5475b7449ca84d272d2c5024de1/embed?autostart=1&ui_controls=1&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=1&ui_watermark_link=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/dc77a5475b7449ca84d272d2c5024de1/thumbnails/005c22cfcf3d46c2ba686d73d2a8fff3/7e262243994a4c0a86a6fac1c03c9d19.jpeg',
        tags: ['geography', 'earth', 'core', 'geology', '3d']
    },
    {
        id: 'sf-respiratory-anim',
        title: {
            uz: 'Nafas Olish Tizimi',
            en: 'Respiratory System',
            ru: 'Дыхательная Система'
        },
        description: {
            uz: "O'pka va bronxlarning nafas olish animatsiyasi.",
            en: 'Breathing animation of lungs and bronchi.',
            ru: 'Анимация дыхания легких и бронхов.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/5edfedbf0d1a451e9a06339dabc3151f/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/5edfedbf0d1a451e9a06339dabc3151f/thumbnails/6de509877ee6451097cc6041fcde2fa3/659b903e79d943dcad27015b2764689a.jpeg',
        tags: ['biology', 'anatomy', 'lungs', '3d', 'animated']
    },
    {
        id: 'sf-digestive-anim',
        title: {
            uz: 'Hazm Qilish Tizimi',
            en: 'Digestive System',
            ru: 'Пищеварительная Система'
        },
        description: {
            uz: 'Inson hazm qilish tizimining 3D animatsiyasi.',
            en: '3D animation of the human digestive system.',
            ru: '3D анимация пищеварительной системы человека.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/e11f3ca284ab4fea9b20a32ea3f0ee35/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/e11f3ca284ab4fea9b20a32ea3f0ee35/thumbnails/13e06314caff4e73b5047ae4ea7a0bfc/8b8dbe17eb6a4518a1a798ade063edbf.jpeg',
        tags: ['biology', 'anatomy', 'stomach', '3d', 'animated']
    },
    {
        id: 'sf-volcano-anim',
        title: {
            uz: 'Vulkan Otilishi',
            en: 'Volcano Eruption',
            ru: 'Извержение Вулкана'
        },
        description: {
            uz: 'Vulkan otilishi va kul buluti animatsiyasi.',
            en: 'Animation of volcano eruption and ash cloud.',
            ru: 'Анимация извержения вулкана и облака пепла.'
        },
        category: 'Earth Science',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/b3618e4ad126401a9128bb40d8adbb73/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/b3618e4ad126401a9128bb40d8adbb73/thumbnails/c5ff71bbdb924c2d9df95a92f4789dfb/4c99b83fbd144469b079b72696f4f165.jpeg',
        tags: ['geography', 'earth', 'volcano', 'geology', '3d', 'animated']
    },
    {
        id: 'sf-tectonic-anim',
        title: {
            uz: 'Tektonik Plitalar',
            en: 'Tectonic Plates',
            ru: 'Тектонические Плиты'
        },
        description: {
            uz: "Yer qobig'i plitalarining harakati animatsiyasi.",
            en: 'Animation of tectonic plate movements.',
            ru: 'Анимация движения тектонических плит.'
        },
        category: 'Earth Science',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/969a05f3bf244cedba2d4c91064011fa/embed?autostart=1',
        thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        tags: ['geography', 'earth', 'plates', 'geology', '3d', 'animated']
    },
    {
        id: 'sf-muscle-contraction',
        title: {
            uz: 'Mushak Qisqarishi',
            en: 'Muscle Contraction',
            ru: 'Сокращение Мышц'
        },
        description: {
            uz: 'Aktin va miozin iplarining harakati animatsiyasi.',
            en: 'Animation of actin and myosin filament movement.',
            ru: 'Анимация движения нитей актина и миозина.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/34eb3e551a034528ae2d3b1f1c53684e/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/34eb3e551a034528ae2d3b1f1c53684e/thumbnails/2e26a30cd1ca427cb0483228b7a65319/b11caad6fe2647f889ea7f70d25ca697.jpeg',
        tags: ['biology', 'muscles', 'physiology', '3d', 'animated']
    },
    {
        id: 'sf-photosynthesis',
        title: {
            uz: 'Fotosintez Jarayoni',
            en: 'Photosynthesis',
            ru: 'Фотосинтез'
        },
        description: {
            uz: 'Fotosintez va elektron tashish zanjiri 3D.',
            en: '3D Electron transport chain and photosynthesis.',
            ru: '3D Электронно-транспортная цепь и фотосинтез.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/f9f2683904414f8c97a61a330488596d/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/f9f2683904414f8c97a61a330488596d/thumbnails/7b38a70681744d76bc07afa84cde4c56/85e9356125a7416cbe593d205104c4e3.jpeg',
        tags: ['biology', 'plants', 'energy', '3d', 'animated']
    },
    {
        id: 'sf-ocean-currents',
        title: {
            uz: 'Okean Oqimlari',
            en: 'Ocean Currents',
            ru: 'Океанические Течения'
        },
        description: {
            uz: 'Dunyo okeani oqimlarining harakati 3D.',
            en: '3D movement of world ocean currents.',
            ru: '3D движение мировых океанических течений.'
        },
        category: 'Earth Science',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/22e89f4cd2ea4b8c953a1f0b2712e37b/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/22e89f4cd2ea4b8c953a1f0b2712e37b/thumbnails/8c1b4f20adba4740bad287522f6bcc3c/8aca92c2853a42bc95a6a46029b88f9c.jpeg',
        tags: ['geography', 'ocean', 'currents', 'earth', '3d', 'animated']
    },
    {
        id: 'sf-virus-structure',
        title: {
            uz: 'Virus Tuzilishi',
            en: 'Virus Structure',
            ru: 'Структура Вируса'
        },
        description: {
            uz: 'Virusning (koronavirus) 3D animatsiyali modeli.',
            en: '3D animated model of a virus (coronavirus).',
            ru: '3D анимированная модель вируса (коронавирус).'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/250d0bc57cba4b2780d255052404ecb6/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/250d0bc57cba4b2780d255052404ecb6/thumbnails/d418f48000dc41da9cd051301d202d36/c1cca1e989ca40d1b0c2e399d2ddca21.jpeg',
        tags: ['biology', 'virus', 'microbiology', '3d', 'animated']
    },
    {
        id: 'sf-human-anatomy-full',
        title: {
            uz: "To'liq Inson Anatomiyasi",
            en: 'Full Human Anatomy',
            ru: 'Полная Анатомия Человека'
        },
        description: {
            uz: 'Inson tanasining barcha tizimlari 3D animatsiyasi.',
            en: '3D animation of all human body systems.',
            ru: '3D анимация всех систем человеческого тела.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/9b0b079953b840bc9a13f524b60041e4/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/9b0b079953b840bc9a13f524b60041e4/thumbnails/7f730db44a9e4c60a2f1f6aabb7b0e32/f63d6253c3df420f9817f612fd7f8f5f.jpeg',
        tags: ['biology', 'anatomy', 'skeleton', '3d', 'animated']
    },
    {
        id: 'sf-head-anatomy',
        title: {
            uz: 'Bosh Anatomiyasi',
            en: 'Human Head Anatomy',
            ru: 'Анатомия Головы'
        },
        description: {
            uz: 'Inson boshi va miyasi qatlamlari 3D.',
            en: '3D layers of the human head and brain.',
            ru: '3D слои человеческой головы и мозга.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/c240eee6c2824f8cbb105129392711b2/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/c240eee6c2824f8cbb105129392711b2/thumbnails/231248697e5b4d4abe824cc4908b7ee3/20762eb245fa47f8acd86d96e3dfa354.jpeg',
        tags: ['biology', 'anatomy', 'brain', 'head', '3d']
    },
    {
        id: 'sf-dna-rna-viz',
        title: {
            uz: 'DNK va RNK Vizualizatsiyasi',
            en: 'DNA & RNA Visualization',
            ru: 'Визуализация ДНК и РНК'
        },
        description: {
            uz: 'Genetik materialning batafsil 3D animatsiyasi.',
            en: 'Detailed 3D animation of genetic material.',
            ru: 'Детальная 3D анимация генетического материала.'
        },
        category: 'Biology',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/f0ef115f9e9646a28642a2d509b8d727/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/f0ef115f9e9646a28642a2d509b8d727/thumbnails/31bdd51aa7b0429d83896f0f6981188a/0509761afe4147cfa86f11fb1f903ef1.jpeg',
        tags: ['biology', 'dna', 'rna', 'genetics', '3d', 'animated']
    },
    {
        id: 'sf-moon-surface',
        title: {
            uz: 'Oy Sirti',
            en: 'Moon Surface',
            ru: 'Поверхность Луны'
        },
        description: {
            uz: 'Oy landshaftining batafsil 3D modeli.',
            en: 'Detailed 3D model of the lunar landscape.',
            ru: 'Детальная 3D модель лунного ландшафта.'
        },
        category: 'Astronomy',
        provider: 'Sketchfab',
        embedUrl: 'https://sketchfab.com/models/26cc0b7878bb4d919b68e2be399db466/embed?autostart=1',
        thumbnailUrl: 'https://media.sketchfab.com/models/26cc0b7878bb4d919b68e2be399db466/thumbnails/ae378e302dd54220a625b346659f0b29/384add13b19d413d823b2b293bba3f1e.jpeg',
        tags: ['astronomy', 'space', 'moon', '3d']
    }
];
