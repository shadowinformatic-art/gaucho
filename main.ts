// Al tocar vacas → ganar puntos
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.changeScoreBy(1)
    music.baDing.play()
    if (info.score() >= 10) {
        game.over(true, effects.confetti)
    }
})
// Al tocar enemigos → perder vida
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy(effects.fire, 100)
    info.changeLifeBy(-1)
    music.zapped.play()
})
let vaca: Sprite = null
let enemigo: Sprite = null
scene.setBackgroundColor(7)
// Personaje principal: gaucho joven
let gaucho = sprites.create(assets.image`gaucho`, SpriteKind.Player)
controller.moveSprite(gaucho, 100, 100)
gaucho.setStayInScreen(true)
info.setLife(3)
// Crear enemigos (gauchos mayores y animales)
game.onUpdateInterval(2000, function () {
    enemigo = sprites.create(assets.image`serpiente`, SpriteKind.Enemy)
    enemigo.setPosition(Math.randomRange(0, 160), 0)
    enemigo.vy = 30
})
// Crear vacas que hay que salvar
game.onUpdateInterval(3000, function () {
    vaca = sprites.create(assets.image`vaca`, SpriteKind.Food)
    vaca.setPosition(Math.randomRange(10, 150), Math.randomRange(10, 110))
})
