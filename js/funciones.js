const inst = Vue.createApp({
    
    created(){
        this.cargarPersonajes();
        this.personajeFiltrado=this.personajes;
    },

    data(){
        return{
            personajes:[],
            personajeFiltrado:[],
            raza:"Todos",
            mostrar:true,
            persSelect:{}
        }
    },
    methods:{
        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=10").then(respuesta=>{
                this.personajes=respuesta.data.items;
                console.log(respuesta);
                this.personajeFiltrado=this.personajes;
            })
        },
        filtrarPorRaza(raza){
            this.raza=raza;
            if(this.raza=="Todos"){
                this.personajeFiltrado=this.personajes;
            }else{
                this.personajeFiltrado=this.personajes.filter(personaje => personaje.race.includes(this.raza));
            }
        },
        verMas(personaje){
            this.mostrar=false;
            this.persSelect=personaje;
        },
        volver(){
            this.mostrar=true;
        }
    }
        
});

const app = inst.mount("#contenedor")
