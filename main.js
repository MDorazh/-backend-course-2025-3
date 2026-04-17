const fs = require('fs');
const { program } = require('commander');

program
  .option('-i, --input <path>', 'шлях до вхідного файлу')
  .option('-o, --output <path>', 'шлях до файлу для запису')
  .option('-d, --display', 'вивести результат у консоль')
  // Параметри Варіанту 6 (Титанік)
  .option('-s, --survived', 'відображати лише тих, хто вижив')
  .option('-a, --age', 'відображати вік пасажирів');

program.parse(process.argv);
const options = program.opts();

// 1. Перевірка на обов'язковий параметр -i
if (!options.input) {
    console.error("Please, specify input file");
    process.exit(1);
}

// 2. Перевірка на наявність файлу
if (!fs.existsSync(options.input)) {
    console.error("Cannot find input file");
    process.exit(1);
}

try {
    // 3. Читання файлу
    const rawData = fs.readFileSync(options.input, 'utf8');
    let data = JSON.parse(rawData);

    // 4. Фільтрація (Варіант 6: тільки ті, хто вижили)
    if (options.survived) {
        data = data.filter(p => p.Survived === "1");
    }

    // 5. Форматування виводу згідно з прикладом (Ім'я Вік Квиток)
    const resultLines = data.map(p => {
        const name = p.Name;
        const ticket = p.Ticket;
        // Якщо додано -a, вставляємо вік, інакше — порожньо
        const age = options.age ? ` ${p.Age ?? ''}` : "";
        
        return `${name}${age} ${ticket}`;
    });

    const resultString = resultLines.join('\n');

    // 6. Логіка виводу
    if (options.output) {
        fs.writeFileSync(options.output, resultString, 'utf8');
    }

    if (options.display) {
        // Якщо результат порожній (після фільтрації), виводимо нічого або пустий рядок
        if (resultString) {
            console.log(resultString);
        }
    }

} catch (error) {
    console.error("Error processing data:", error.message);
}