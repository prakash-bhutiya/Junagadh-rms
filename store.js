// RMS.Store
(function () {
    class Store {
        constructor() {
            this.init();
            this.selectedMemberId = null; // State for Admin Editing
        }

        init() {
            if (!localStorage.getItem('rms_users')) {
                const admin = {
                    id: '1',
                    username: 'admin',
                    password: 'admin',
                    role: 'admin',
                    name: 'System Admin',
                    mobile: '0000000000'
                };
                localStorage.setItem('rms_users', JSON.stringify([admin]));
            }
            if (!localStorage.getItem('rms_loans')) localStorage.setItem('rms_loans', JSON.stringify([]));
            if (!localStorage.getItem('rms_savings')) localStorage.setItem('rms_savings', JSON.stringify([]));
            if (!localStorage.getItem('rms_session')) localStorage.setItem('rms_session', JSON.stringify(null));
        }

        // Auth
        login(username, password) {
            const users = JSON.parse(localStorage.getItem('rms_users'));
            const user = users.find(u => u.username === username && u.password === password);
            if (user) {
                localStorage.setItem('rms_session', JSON.stringify(user));
                return user;
            }
            return null;
        }

        logout() {
            localStorage.setItem('rms_session', JSON.stringify(null));
        }

        getCurrentUser() {
            return JSON.parse(localStorage.getItem('rms_session'));
        }

        // Members
        getUsers() {
            return JSON.parse(localStorage.getItem('rms_users'));
        }

        getUser(id) {
            return this.getUsers().find(u => u.id === id);
        }

        addUser(user) {
            const users = this.getUsers();
            user.id = Date.now().toString();
            user.role = 'member';
            users.push(user);
            localStorage.setItem('rms_users', JSON.stringify(users));
        }

        updateUser(updatedUser) {
            const users = this.getUsers().map(u => u.id === updatedUser.id ? updatedUser : u);
            localStorage.setItem('rms_users', JSON.stringify(users));
        }

        // Loans
        getLoans() {
            return JSON.parse(localStorage.getItem('rms_loans'));
        }

        getMemberLoan(memberId) {
            return this.getLoans().find(l => l.memberId === memberId && l.status === 'active');
        }

        addLoan(loan) {
            const loans = this.getLoans();
            loan.id = Date.now().toString();
            loan.status = 'active';
            loan.transactions = [];
            loans.push(loan);
            localStorage.setItem('rms_loans', JSON.stringify(loans));
        }

        updateLoan(updatedLoan) {
            const loans = this.getLoans().map(l => l.id === updatedLoan.id ? updatedLoan : l);
            localStorage.setItem('rms_loans', JSON.stringify(loans));
        }

        addLoanTransaction(loanId, transaction) {
            const loans = this.getLoans();
            const loan = loans.find(l => l.id === loanId);
            if (loan) {
                transaction.id = Date.now().toString();
                loan.transactions.push(transaction);
                localStorage.setItem('rms_loans', JSON.stringify(loans));
            }
        }

        // Savings
        getSavings() {
            return JSON.parse(localStorage.getItem('rms_savings'));
        }

        getMemberSavings(memberId) {
            return this.getSavings().filter(s => s.memberId === memberId);
        }

        addSaving(saving) {
            const savings = this.getSavings();
            saving.id = Date.now().toString();
            if (!saving.date) saving.date = new Date().toISOString();
            savings.push(saving);
            localStorage.setItem('rms_savings', JSON.stringify(savings));
        }
    }

    window.RMS.Store = Store;
})();
