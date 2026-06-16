const date = new Date();
console.log(date);

const hours = date.getHours();
console.log(hours);

const minutes = date.getMinutes();
console.log(minutes);

const weekdays = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const day = date.getDay();
console.log(day);
console.log(weekdays[day]);

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun',
                'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const month = date.getMonth();
console.log(month);
console.log(months[month]);