function server1(callback) {
    setTimeout(() => {
        console.log('this task took 2 seconds to complete');
        callback();
    }, 2000);
}

function server2(callback) {
    setTimeout(() => {
        console.log(`this task only took half a second`);
        callback();
    }, 500);
}

server1(() => {
    server2(() => {
        console.log('all task had been completed')
    })
}
)

let marks = [100, 90, 67, 89, 90, 70];

function calculate_total(marks, callback) {
    console.log(`calculating total marks .......`);
    setTimeout(() => {
        let total = 0;
        marks.forEach(mark => {
            total += mark;
        });
        console.log(`total mark had been calculated`);
        callback(total, marks.length);
    }, 2000);
}


function calculate_average(total, count, callback) {
    console.log(`calculating Average.....`);
    setTimeout(() => {
        let average = total / count;
        console.log(`average had been calculated `);
        callback(average);

    }, 500);
}

function calculate_grade(average, callback) {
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
        callback(grade);
    }, 3000);

}


calculate_total(marks, (total) => {
    console.log(`total mark is ${total}`);
    calculate_average(total, marks.length, (average) => {
        console.log(`Average marks is ${average}`);
        calculate_grade(average, (grade) => {
            console.log(`grade is ${grade}`);
            console.log(`all task completed`);
        })
    })
})