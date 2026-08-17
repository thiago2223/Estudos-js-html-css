const menu = {
    class: ".Principal",
    ativar() {
        const menuElement = document.querySelector(this.class);
        console.log(menuElement);
    }
};
menu.ativar();