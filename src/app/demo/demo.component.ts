import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-demo',
  templateUrl: './demo.component.html',
  styleUrls: ['./demo.component.scss']
})
export class DemoComponent implements OnInit {

  formData: FormGroup;

  sunmitFlag: boolean = false;

  array: any = [];

  updatevalue: any = "";
  index: any = ""
  seperateData: any;

  constructor(private fb: FormBuilder) {

  }

  ngOnInit() {
    this.formData = this.fb.group({
      fullname: ["", [Validators.required]],
      mobileNumber: ["", [Validators.required, Validators.maxLength(10), Validators.pattern('[0-9]*')]],
      emailId: ["", [Validators.required]],
      address: ["", [Validators.required]],
      date: ["", [Validators.required]],
    });
  }

  submitform() {
    debugger
    this.sunmitFlag = true
    if (this.formData.invalid) {
      return;
    }

    if (this.index == "") {

      this.array.push(this.formData.value);
      this.index = ""

      this.resetform()
      console.log(this.formData.value);
      // let index=this.index
      // this.array.splice(index,1)
      return

    }
    else {
      let newJson = this.formData.value
      //this.array[this.index]=Object.assign({},newJson)
      this.array[this.index] = newJson;
      this.index = ""

      this.resetform()
      return
    }

  }

  getbyId(data:any)
  {
this.seperateData=data

  }

  updateRow(data, i) {
    //this.formData.fullname=data.fullname;
    //this.updatevalue=data;
    this.index = i.toString()
    this.formData.patchValue(data);
    console.log(this.index)
  }

  resetform() {
    this.formData.reset();
  }


  deleteRow(id: number) {
    let status = confirm('pakka delete krna chahte ho bhai🤣😊')

    if (status) {
      // this.array.removeAt(index)
      this.array = this.array.filter((v, i) =>
        i !== id
      )
    } else {
      alert('ye bhi sahi h 🙌🙌🙌🙌')
    }
  }



}
