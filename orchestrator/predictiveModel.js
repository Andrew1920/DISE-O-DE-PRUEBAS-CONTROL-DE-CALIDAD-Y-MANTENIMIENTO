class PredictiveModel {

    predict(history) {

        const average =

        history.reduce((a,b)=>a+b,0)

        / history.length;

        if(average>0.8)

        return "Alta Probabilidad de Fallo";

        if(average>0.5)

        return "Media";

        return "Baja";

    }

}

module.exports=PredictiveModel;