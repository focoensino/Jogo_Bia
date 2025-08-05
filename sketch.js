var trex, chao, nuvem, cacto, escolherCacto, tempoJogo;
var trexCorrendo, trexColidiu, subchao;
var imagemChao, imagemNuvem;
var imagenCacto1, imagenCacto2, imagenCacto3, imagenCacto4, imagenCacto5, imagenCacto6;
var fimDeJogo, reiniciar, imagemFim, imagemReiniciar;
var somPulo, somMorrendo, somCheckPoint;

const jogar = 1;
const encerrar = 0;
var estadoJogo = jogar;

function preload() {
  trexCorrendo = loadAnimation('trex1.png', 'trex2.png', 'trex3.png');
  trexColidiu = loadAnimation('trex_collided.png');

  imagemChao = loadImage('ground2.png');
  imagemNuvem = loadImage('cloud.png');

  imagenCacto1 = loadImage('obstacle1.png');
  imagenCacto2 = loadImage('obstacle2.png');
  imagenCacto3 = loadImage('obstacle3.png');
  imagenCacto4 = loadImage('obstacle4.png');
  imagenCacto5 = loadImage('obstacle5.png');
  imagenCacto6 = loadImage('obstacle6.png');

  imagemFim = loadImage('gameOver.png');
  imagemReiniciar = loadImage('restart.png');

  somPulo = loadSound("jump.mp3");
  somMorrendo = loadSound("die.mp3");
  somCheckPoint = loadSound("checkPoint.mp3");
}

function setup() {
  createCanvas(600, 200);

  trex = createSprite(50, 160, 20, 50);
  trex.addAnimation('correndo', trexCorrendo);
  trex.addAnimation('colidiu', trexColidiu);
  trex.scale = 0.5;

  chao = createSprite(200, 180, 400, 20);
  chao.addImage('chao', imagemChao);
  chao.x = chao.width / 2;

  subchao = createSprite(200, 190, 400, 10);
  subchao.visible = false;

  fimDeJogo = createSprite(300, 80);
  fimDeJogo.addImage(imagemFim);
  fimDeJogo.scale = 0.5;
  fimDeJogo.visible = false;

  reiniciar = createSprite(300, 120);
  reiniciar.addImage(imagemReiniciar);
  reiniciar.scale = 0.5;
  reiniciar.visible = false;

  trex.setCollider('circle', 0, 0, 40);
  trex.debug = false;

  tempoJogo = 0;

  grupoDeCactos = new Group();
  grupoDeNuvens = new Group();
}

function draw() {
  background(180);
  text('Tempo: ' + tempoJogo, 500, 30);

  if (estadoJogo === jogar) {
    tempoJogo += Math.round(getFrameRate() / 60);

    if (tempoJogo > 0 && tempoJogo % 100 === 0) {
      somCheckPoint.play();
    }

    fimDeJogo.visible = false;
    reiniciar.visible = false;

    chao.velocityX = -(3 + tempoJogo / 100);

    if (chao.x < 0) {
      chao.x = chao.width / 2;
    }

    // Pulo com espaço
    if (keyDown('space') && trex.y > 160) {
      pular();
    }

    trex.velocityY += 0.5;

    gerarNuvens();
    gerarCactos();

    if (grupoDeCactos.isTouching(trex)) {
      estadoJogo = encerrar;
      somMorrendo.play();
    }

  } else if (estadoJogo === encerrar) {
    fimDeJogo.visible = true;
    reiniciar.visible = true;

    chao.velocityX = 0;
    trex.velocityY = 0;

    grupoDeNuvens.setVelocityXEach(0);
    grupoDeCactos.setVelocityXEach(0);

    grupoDeNuvens.setLifetimeEach(-1);
    grupoDeCactos.setLifetimeEach(-1);

    trex.changeAnimation('colidiu');

    if (mousePressedOver(reiniciar)) {
      restart();
    }
  }

  trex.collide(subchao);
  drawSprites();
}

// Função separada para pulo (usada por espaço e toque)
function pular() {
  if (trex.y > 160) {
    trex.velocityY = -10;
    somPulo.play();
  }
}

// Função para toque em tela
function touchStarted() {
  if (estadoJogo === jogar) {
    pular();
  }
  return false; // Impede comportamento padrão
}

function restart() {
  estadoJogo = jogar;
  fimDeJogo.visible = false;
  reiniciar.visible = false;
  grupoDeCactos.destroyEach();
  grupoDeNuvens.destroyEach();
  trex.changeAnimation('correndo');
  tempoJogo = 0;
}

function gerarCactos() {
  if (frameCount % 60 === 0) {
    cacto = createSprite(600, 165, 10, 40);
    cacto.velocityX = -(3 + tempoJogo / 100);

    escolherCacto = Math.round(random(1, 6));
    switch (escolherCacto) {
      case 1: cacto.addImage(imagenCacto1); break;
      case 2: cacto.addImage(imagenCacto2); break;
      case 3: cacto.addImage(imagenCacto3); break;
      case 4: cacto.addImage(imagenCacto4); break;
      case 5: cacto.addImage(imagenCacto5); break;
      case 6: cacto.addImage(imagenCacto6); break;
    }

    cacto.scale = 0.4;
    cacto.lifetime = 220;

    grupoDeCactos.add(cacto);
  }
}

function gerarNuvens() {
  if (frameCount % 90 === 0) {
    nuvem = createSprite(600, 100, 40, 10);
    nuvem.y = Math.round(random(60, 100));
    nuvem.addImage(imagemNuvem);
    nuvem.scale = 0.4;
    nuvem.velocityX = -3;
    nuvem.lifetime = 220;

    nuvem.depth = trex.depth;
    trex.depth += 1;

    grupoDeNuvens.add(nuvem);
  }
}
