const expenseTracker = {
    expenses: [],
    nextId: 1,

    addExpense(title, amount, category) {
        if (typeof title !== 'string' || title.trim() === '') {
            console.log('Ошибка: название не может быть пустым');
            return;
        }
        if (typeof amount !== 'number' || amount <= 0) {
            console.log('Ошибка: сумма должна быть положительным числом');
            return;
        }
        if (typeof category !== 'string' || category.trim() === '') {
            console.log('Ошибка: категория не может быть пустой');
            return;
        }

        const expense = {
            id: this.nextId++,
            title: title.trim(),
            amount: amount,
            category: category.trim()
        };
        this.expenses.push(expense);
        console.log('Расход добавлен:', expense);
    },

    printAllExpenses() {
        if (this.expenses.length === 0) {
            console.log('Список расходов пуст');
            return;
        }
        console.log('=== Список всех расходов ===');
        this.expenses.forEach(exp => {
            console.log(`ID: ${exp.id}, Название: ${exp.title}, Сумма: ${exp.amount}, Категория: ${exp.category}`);
        });
    },

    getTotalAmount() {
        const total = this.expenses.reduce((acc, exp) => acc + exp.amount, 0);
        console.log(`Общая сумма расходов: ${total}`);
        return total;
    },

    getExpensesByCategory(category) {
        if (typeof category !== 'string' || category.trim() === '') {
            console.log('Ошибка: категория не может быть пустой');
            return [];
        }
        const filtered = this.expenses.filter(exp => exp.category.toLowerCase() === category.toLowerCase().trim());
        if (filtered.length === 0) {
            console.log(`Расходы в категории "${category}" не найдены`);
            return [];
        }
        const total = filtered.reduce((acc, exp) => acc + exp.amount, 0);
        console.log(`Категория: "${category}"`);
        console.log(`Количество расходов: ${filtered.length}`);
        console.log(`Общая сумма: ${total}`);
        filtered.forEach(exp => {
            console.log(`  ID: ${exp.id}, Название: ${exp.title}, Сумма: ${exp.amount}`);
        });
        return filtered;
    },

    findExpenseByTitle(searchString) {
        if (typeof searchString !== 'string' || searchString.trim() === '') {
            console.log('Ошибка: строка поиска не может быть пустой');
            return null;
        }
        const found = this.expenses.find(exp => exp.title.toLowerCase().includes(searchString.toLowerCase().trim()));
        if (found) {
            console.log('Найден расход:');
            console.log(`ID: ${found.id}, Название: ${found.title}, Сумма: ${found.amount}, Категория: ${found.category}`);
            console.log('Вы можете использовать найденный расход для дальнейших действий.');
            return found;
        } else {
            console.log(`Расход с названием, содержащим "${searchString}", не найден`);
            return null;
        }
    },

    deleteExpenseById(id) {
        if (typeof id !== 'number' || id <= 0) {
            console.log('Ошибка: некорректный ID');
            return false;
        }
        const index = this.expenses.findIndex(exp => exp.id === id);
        if (index === -1) {
            console.log(`Расход с ID ${id} не найден`);
            return false;
        }
        const deleted = this.expenses.splice(index, 1)[0];
        console.log('Расход удалён:', deleted);
        return true;
    },

    getCategoryStatistics() {
        if (this.expenses.length === 0) {
            console.log('Нет расходов для статистики');
            return {};
        }
        const stats = {};
        this.expenses.forEach(exp => {
            if (!stats[exp.category]) {
                stats[exp.category] = { count: 0, total: 0 };
            }
            stats[exp.category].count++;
            stats[exp.category].total += exp.amount;
        });
        console.log('=== Статистика по категориям ===');
        for (let cat in stats) {
            console.log(`Категория: ${cat}, Количество: ${stats[cat].count}, Сумма: ${stats[cat].total}`);
        }
        return stats;
    }
};

expenseTracker.addExpense('Кофе', 250, 'Еда');
expenseTracker.addExpense('Обед', 500, 'Еда');
expenseTracker.addExpense('Такси', 300, 'Транспорт');
expenseTracker.addExpense('Кино', 400, 'Развлечения');

expenseTracker.printAllExpenses();
expenseTracker.getTotalAmount();
expenseTracker.getExpensesByCategory('Еда');
expenseTracker.findExpenseByTitle('Кофе');
expenseTracker.deleteExpenseById(2);
expenseTracker.printAllExpenses();
expenseTracker.getCategoryStatistics();

expenseTracker.addExpense('', 100, 'Еда');
expenseTracker.addExpense('Книга', -50, 'Развлечения');
expenseTracker.addExpense('Книга', 300, '');
expenseTracker.findExpenseByTitle('');
expenseTracker.deleteExpenseById(999);