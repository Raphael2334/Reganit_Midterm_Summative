
let transactionsProcessed = 0;
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyU17R5Hr_vXeWLbBBy0q5tzgUHoY7QkjbZIWSuGZ3X_ImwsU5zk5quOyJkT1Et-8f3mQ/exec';

function resetForm() {
    document.getElementById('customerName').value = '';
    document.getElementById('waterConsumption').value = '';
    document.getElementById('customerType').value = 'Regular';
    document.getElementById('statementOutput').textContent = '';
}

function generateBill() {
    const customerName = document.getElementById('customerName').value.trim();
    const consumptionValue = document.getElementById('waterConsumption').value.trim();
    const customerType = document.getElementById('customerType').value;
    const output = document.getElementById('statementOutput');

    //validation
    if (!customerName || !consumptionValue) {
        output.textContent = 'Please enter the customer name and water consumption.';
        return;
    }

    const consumption = parseFloat(consumptionValue);
    if (isNaN(consumption) || consumption < 0) {
        output.textContent = 'Please enter a valid water consumption value.';
        return;
    }

    // Counter while loop
    let count = 0;
    while (count < 1) {
        transactionsProcessed += 1;
        count += 1;
    }
    document.getElementById('counter').textContent = transactionsProcessed;

    // Conditional structure
    let rate = 0;
    let discountRate = 0;

    if (consumption <= 20) {
        rate = 25;
    } else if (consumption <= 40) {
        rate = 35;
    } else if (consumption <= 60) {
        rate = 45;
    } else {
        rate = 60;
    }

    switch (customerType) {
        case 'Senior Citizen':
            discountRate = 0.25;
            break;
        case 'Solo Parent':
            discountRate = 0.15;
            break;
        default:
            discountRate = 0;
            break;
    }

    const amount = consumption * rate;
    const discountAmount = amount * discountRate;
    const amountDue = amount - discountAmount;

    const record = {
        customerName,
        waterConsumption: consumption,
        customerType,
        amount,
        discountAmount,
        amountDue
    };

    output.textContent =
        '================================\n' +
        'Water Billing \n' +
        '================================\n' +
        'Customer Name: ' + customerName + '\n' +
        'Customer Type: ' + customerType + '\n' +
        'Water usage: ' + consumption.toFixed(2) + ' m³\n' +
        'Rate: ₱' + rate.toFixed(2) + '\n' +
        '________________________________\n' +
        'Amount: ₱' + amount.toFixed(2) + '\n' +
        'Discount: ₱' + discountAmount.toFixed(2) + '\n' +
        '________________________________\n' +
        'Total Bill: ₱' + amountDue.toFixed(2);

    recordSubmission(record);
}


function recordSubmission(record) {
    const payload = {
        customerName: record.customerName,
        waterConsumption: record.waterConsumption,
        customerType: record.customerType,
        amount: record.amount,
        discountAmount: record.discountAmount,
        amountDue: record.amountDue
    };

    console.log('Posting record to Google Apps Script:', payload);

    fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'cors',
        body: JSON.stringify(payload)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('HTTP ' + response.status + ' ' + response.statusText);
            }
            return response.text();
        })
        .then(result => console.log('Saved successfully:', result))
        .catch(err => console.error('Could not record submission:', err));
}


/** Water Consumption (Cubic Meter) Rate per Cubic Meter (₱)
1 – 20 25.00
21 – 40 35.00
41 – 60 45.00
Above 60 60.00
Customer Type Discount
Regular No Discount (0%)
Senior Citizen 25% of the Total Amount
Solo Parent 15% of the Total Amount */