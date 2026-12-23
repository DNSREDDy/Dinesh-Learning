export class UserModel{
    constructor(
        public userName:string ,
        public email:string ,
        public contactNumber:string ,
        public gender:string ,
        public terms:boolean ,
        public city:string
        //These Data members are named same as defined in name attribute in HTML
        )
    {}
}