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


async function execute() {
    const calculate_tot = await calculate_total(marks);
    console.log(calculate_tot);

    const calculate_avg = await calculate_average(calculate_tot, marks.length);
    console.log(calculate_avg);

    const calculate_grd = await calculate_grade(calculate_avg);
    console.log(calculate_grd);
giti 
    console.log(`process completed`);
}

execute()