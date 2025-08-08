$(document).ready(function () {
    $('#carousel-imagens').slick({
        autoplay: true,
        arrows: false
    });

    $('#telefone').mask('(00) 00000-0000');
    $('#cpf').mask('000.000.000-00', { reverse: true });
    $('#cep').mask('00000-000');

    $('#form').validate({
        rules: {
            nome: { required: true, minlength: 3 },
            email: { required: true, email: true },
            telefone: { required: true },
            cpf: { required: true },
            endereco: { required: true },
            cep: { required: true }
        },
        messages: {
            nome: { required: "Por favor, insira seu nome completo", minlength: "Seu nome deve ter pelo menos 3 caracteres" },
            email: { required: "Por favor, insira seu e-mail", email: "Digite um e-mail válido" },
            telefone: { required: "Por favor, insira seu telefone" },
            cpf: { required: "Por favor, insira seu CPF" },
            endereco: { required: "Por favor, insira seu endereço" },
            cep: { required: "Por favor, insira seu CEP" }
        },
        errorElement: 'span',
        errorClass: 'error'
    });


    $('.container').hide().fadeIn(1000);

    $('input').focus(function () {
        $(this).css({
            'border-color': '#007bff',
            'box-shadow': '0 0 5px rgba(0, 123, 255, 0.5)'
        });
    }).blur(function () {
        $(this).css({
            'border-color': '#ccc',
            'box-shadow': 'none'
        });
    });

    $('button').hover(
        function () {
            $(this).stop().animate({ backgroundColor: '#0056b3' }, 200);
        },
        function () {
            $(this).stop().animate({ backgroundColor: '#007bff' }, 200);
        }
    );

    $('#form').submit(function(e) {
        e.preventDefault();

        if ($(this).valid()) {
            $('.container').html('<h2>Obrigado! Seu pedido foi enviado com sucesso.</h2>').hide().fadeIn(1000);
        }
    });
});