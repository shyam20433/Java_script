

let marks = [100, 90, 67, 89, 90, 70];

function calculate_total(marks) {


    return new Promise((resolve, reject) => {
        console.log(`calculating total marks .......`);
        setTimeout(() => {
            let total = 0;
            marks.forEach(mark => {
                total += mark;
            });
            console.log(`total mark had been calculated`);
            resolve(total, marks.length);
        }, 2000);

    })

}


function calculate_average(total, count) {

    return new Promise((resolve, reject) => {
        console.log(`calculating Average.....`);
        setTimeout(() => {
            let average = total / count;
            console.log(`average had been calculated `);
            resolve(average);

        }, 500);
    })

}

function calculate_grade(average) {

    return new Promise((resolve, reject) => {
        console.log(`grade is being determining`);
        let grade;
        setTimeout(() => {
            if (average > 90) {
                grade = 'O';
            }
            else if (average > 80) {
                grade = 'A+';
            }
            else if (average > 70) {
                grade = 'A';
            }
            else if (average > 60) {
                grade = 'B+';
            }
            else if (average > 50) {
                grade = 'c'
            }
            else {
                grade = 'U-Fail'
            }
            resolve(grade);
        }, 3000);

    })

}


calculate_total(marks).then(total => { console.log(total); return calculate_average(total, marks.length) })
    .then(average => { console.log(average); return calculate_grade(average) }).then(grade => { console.log(grade); console.log('process comepleted') })