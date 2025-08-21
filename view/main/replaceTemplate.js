const html=function replaceTemplate(html,bicycle){
    html=html.replace(/<%IMAGE%>/g,bicycle.image)
    html=html.replace(/<%NAME%>/g,bicycle.name)
    let price=bicycle.originalPrice
    if(bicycle.hasDiscount){
        price=(price*(100-bicycle.discount))/100
        html=html.replace(/<%DISCOUNT%>/g, `<div class="discount__rate"><p>${bicycle.discount}% Off</p></div>`)
        html=html.replace(/<%ORIGINALPRICE%>/g,`<p class="old_price">$${bicycle.originalPrice}</p>`)
    }else{
        html=html.replace(/<%DISCOUNT%>/g,'')
        html=html.replace(/<%ORIGINALPRICE%>/g,'')
    }
    html=html.replace(/<%PRICE%>/g,`${price}.00`)
    
    html=html.replace(/<%ID%>/g,bicycle.id)

    for(let index=0;index<bicycle.star;index++){
        html=html.replace(/<%STAR%>/,'checked')
    }
    html=html.replace(/<%STAR%>/,'')
    return html
}

module.exports=html