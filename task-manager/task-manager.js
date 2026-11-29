'use strict';
const progressDivision = document.getElementById('progress');
const taskDivision = document.getElementById('task-area');

const taskNameInput = document.getElementById('task-name');
const taskTotalInput = document.getElementById('task-total');
const taskDedlineInput = document.getElementById('task-deadline');

const taskAddButton = document.getElementById('task-add');
//達成率とか残り件数表示するエリア
let allTotal = 0;
let allCompleted = 0;
function updateprogress(){
  const remaining = allTotal -allCompleted;
  let percentage = 0;

  if(allTotal > 0){
    percentage = allCompleted / allTotal * 100;
  }

  progressDivision.innerText =
  '達成率:' + percentage.toFixed(1) + '% / 残り' + remaining + '件';
}

updateprogress();



//タスク追加エリア
taskAddButton.addEventListener(
  'click',
  () => {
    const taskName     = taskNameInput.value;
    const taskTotal    = Number(taskTotalInput.value);
    const taskDeadline = taskDedlineInput.value;

    console.log(taskName);
    console.log(taskTotal);
    console.log(taskDeadline);
    //何もない場合
    if(taskName.length === 0){
      return;
    }

    if(taskTotal <= 0){
      return;
    }

    if(taskDeadline.length === 0){
      return;
    }


//タスク表示えりあの作成
    const taskCard = document.createElement('div');
    taskCard.setAttribute('class','card mt-3');



    //タスク名の表示
    const headerDivision = document.createElement('div');
    headerDivision.setAttribute('class','card-header');
    headerDivision.innerText = taskName;



    //タスクの詳細を表示
    const bodyDivision = document.createElement('div');
    bodyDivision.setAttribute('class','card-body');

    let taskCompleted = 0;

    const countParagraph = document.createElement('p');
    countParagraph.innerText = taskCompleted + ' / ' + taskTotal;
    
    bodyDivision.appendChild(countParagraph);



    //締切日の表示
    const deadlineParagraph = document.createElement('p');
    deadlineParagraph.innerText = '締切日' + taskDeadline;



    //完了件数を増やす+ボタン
    const plusButton = document.createElement('button');
    plusButton.setAttribute('class', 'btn btn-primary');
    plusButton.innerText = '+';

    plusButton.addEventListener(
      'click',
      () => {
        if(taskCompleted < taskTotal){
          taskCompleted++;
          allCompleted++;

          countParagraph.innerText = taskCompleted + ' / ' + taskTotal;
          updateprogress();
        }
      }
    )
    //完了件数を減らす-ボタン
    const minusButton = document.createElement('button');
    minusButton.setAttribute('class', 'btn btn-secondary me-2');
    minusButton.innerText = '-';
    minusButton.addEventListener(
      'click',
      () => {
        if(taskCompleted > 0){
          taskCompleted--;
          allCompleted--;

          countParagraph.innerText = taskCompleted + ' / ' + taskTotal;
          updateprogress();
        }
      }
    )



    //作成した要素を組み合わせるappendChildは子要素に追加だったかな
    bodyDivision.appendChild(deadlineParagraph);//なんか段々とテキスト数が少ないように並び替えると読みやすいかも
    bodyDivision.appendChild(minusButton);
    bodyDivision.appendChild(plusButton);
    
    taskCard.appendChild(headerDivision);
    taskCard.appendChild(bodyDivision)



    //タスク一覧に追加する
    taskDivision.appendChild(taskCard);

    allTotal += taskTotal;
    updateprogress();
  }
);



/*
今後追加したい機能

・タスクの保存機能
・タスクの削除、編集機能
・達成率をプログレスバーで表示
・締切日までの残り日数を表示
・1日あたりの必要な作業件数を計算
・締切日が近い順に並び替える
・完了したタスクの色を変える
・コードのリファクタリング
・デザインの改善

*/