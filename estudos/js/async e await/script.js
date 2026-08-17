//exemplo de codigo assincrono
function asyncFunction() {
    setTimeout(() => {
        console.log('asyncFunction');
    }, 300);
};
console.log('inicio');
asyncFunction();
console.log('fim');


//callback - assincronismo mais básico.
const login = (email, senha, callback_funcao) => {
    if (senha.length >= 8) {
        setTimeout(() => {
            console.log('Efetuando Login...');
            callback_funcao();
        }, 3000);
    } else {
        console.log('A senha deve ter pelomenos 8 caracteres');
    };
};
const acessoLiberado = () => {
    console.log(`Login efetuado, Bem Vindo Admin`);
};
login('thiago999011@gmail.com', '12345678', acessoLiberado);


//promisses
    //Criação da promise
const myPromise = new Promise((resolve, reject) => {
    const nome = 'Thiago';
    if (nome === 'Thiago') {
        resolve('usuario Thiago encrontrado');
    } else {
        reject('o usuario Thiago não foi encontrado');
    };
});
    //executando a propmise com then
myPromise.then((data) => {
    console.log(data)
})
    //encadeando thens
const myPromise2 = new Promise((resolve, reject) => {
    const nome = 'Thiago';
    if (nome === 'Thiago') {
        resolve('usuario Thiago encrontrado');
    } else {
        reject('o usuario Thiago não foi encontrado');
    };
});
    //executando a propmise com then
myPromise2.then((data) => {
    return data.toLowerCase();
})
    .then((stringModificada) => {
    console.log(stringModificada);
});
    //retorno do catch

const myPromise3 = new Promise((resolve, reject) => {
    const nome = 'JoaO';
    if (nome === 'Thiago') {
        resolve('usuario Thiago encrontrado');
    } else {
        reject('o usuario Thiago não foi encontrado');
    };
});
    //executando a propmise com then
myPromise3.then((data) => {
    consople.log(data);
})
.catch((err) => {
    console.log(`Aconteceu um erro, ${err}`);
});
    //resolver varias promises
const p1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('p1 Ok')
    }, 2000)
})

const p2 = new Promise((resolve, reject) => {
    console.log('p2 Ok')
})

const p3 = new Promise((resolve, reject) => {
    console.log('p3 Ok')
})
const resolveAll = Promise.all([p1, p2, p3]).then((data) => {
    console.log(data)
})
        //corrida para ver com que ordem o js roda as primises
const resolveAllRace = Promise.race([p2, p2, p3]).then((data) => {
    console.log(data);
});
        

        //Caso real
            //fetch request na API do github
                //Fetch API
const username = 'thiago2223';
fetch(`https://api.github.com/users/${username}`, {
    method: 'GET',
    headers: {
        Accept: 'application/vnd.github.v3+json'
    }
}).then((response) => {
    console.log(typeof response);
    console.log(response);
    return response.json()
}).then((data) => {
    console.log(data)
}).catch((err) => {
    console.log(`Houve um erro: ${err}`)
})


// Menu com conexão a api do github - Pratica <>
const userData = {
    username: 'professorguanabara',
    name: '',
    bio: '',
    company: '',
    location: '',
    blog: '',
    public_repos: 0,
    followers: 0,
    following: 0,
    created_at: '',
    avatar_url: '',
    twitter_username: '',
    loadMenuData() {
        return fetch(`https://api.github.com/users/${this.username}`, {
            method: 'GET',
            headers: {
            Accept: 'application/vnd.github.v3+json'
            }
        }).then((response) => response.json())
        .then((data) => {
            this.bio = data.bio;
            this.company = data.company;
            this.location = data.location;
            this.blog = data.blog;
            this.public_repos = data.public_repos;
            this.followers = data.followers;
            this.following = data.following;
            this.created_at = data.created_at;
            this.avatar_url = data.avatar_url;
            this.twitter_username = data.twitter_username;
        }).catch((err) => console.log(`Error: ${err}`));
    },
    showProperty(prop) {
        this.loadMenuData().then(() => {
            console.log(`Buscando informações... | ${prop}`)
        }).then(() => {
            setTimeout(() => {
                console.log(`[${prop}]:`, this[prop]);
            }, 5000);
        });
    }
};
userData.showProperty('bio');