function calculateLoan() {
    let amount = parseFloat(document.getElementById('loanAmount').value);
    let rate = parseFloat(document.getElementById('loanRate').value) / 100 / 12;
    let term = parseFloat(document.getElementById('loanTerm').value) * 12;
    let payment = (amount * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    document.getElementById('loanResult').innerHTML = `Monthly Payment: $${payment.toFixed(2)}`;
}

function calculateInterest() {
    let principal = parseFloat(document.getElementById('principal').value);
    let rate = parseFloat(document.getElementById('interestRate').value);
    let time = parseFloat(document.getElementById('time').value);
    let interest = (principal * rate * time) / 100;
    document.getElementById('interestResult').innerHTML = `Simple Interest: $${interest.toFixed(2)}`;
}

function calculateInvestment() {
    let principal = parseFloat(document.getElementById('invPrincipal').value);
    let rate = parseFloat(document.getElementById('invRate').value) / 100;
    let time = parseFloat(document.getElementById('invTime').value);
    let compound = parseFloat(document.getElementById('invCompound').value);
    let futureValue = principal * Math.pow(1 + rate / compound, compound * time);
    document.getElementById('investmentResult').innerHTML = `Future Value: $${futureValue.toFixed(2)}`;
}

function calculateFinance() {
    let principal = parseFloat(document.getElementById('finPrincipal').value);
    let rate = parseFloat(document.getElementById('finRate').value) / 100;
    let time = parseFloat(document.getElementById('finTime').value);
    let compound = parseFloat(document.getElementById('finCompound').value);
    let futureValue = principal * Math.pow(1 + rate / compound, compound * time);
    document.getElementById('financeResult').innerHTML = `Future Value: $${futureValue.toFixed(2)}`;
}

function calculateIncomeTax() {
    let income = parseFloat(document.getElementById('annualIncome').value);
    let tax = 0;
    if (income <= 11000) {
        tax = 0;
    } else if (income <= 44725) {
        tax = (income - 11000) * 0.12;
    } else if (income <= 95375) {
        tax = (44725 - 11000) * 0.12 + (income - 44725) * 0.22;
    } else {
        tax = (44725 - 11000) * 0.12 + (95375 - 44725) * 0.22 + (income - 95375) * 0.24;
    }
    document.getElementById('incomeTaxResult').innerHTML = `Estimated Tax: $${tax.toFixed(2)}`;
}


function calculateSalary() {
    let gross = parseFloat(document.getElementById('grossSalary').value);
    let deductions = parseFloat(document.getElementById('deductions').value);
    let net = gross - deductions;
    document.getElementById('salaryResult').innerHTML = `Net Salary: $${net.toFixed(2)}`;
}

function calculateSalesTax() {
    let amount = parseFloat(document.getElementById('amount').value);
    let rate = parseFloat(document.getElementById('taxRate').value);
    let total = amount + (amount * rate / 100);
    document.getElementById('salesTaxResult').innerHTML = `Total with Tax: $${total.toFixed(2)}`;
}