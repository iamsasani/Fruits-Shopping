
import Navigation from "./Navigation/Navigation";
import Header from "./Header/Header";
function Main() {
  return (

    <main>
      <Navigation/>
      <Header/>
      <div className="flex ">
        <img className="ml-20 mt-30 w-80 h-100" src="./image/wegetables1.jpg" />
        <figure className="w-150 h-100 mb-50">
          <img
            className=" mt-50 ml-20 w-150 h-80"
            src="./image/wegetables2.jpg"
          />
          <figcaption className="ml-20 mt-3">
            <b> Central California — </b> The person who grew these was located
            in Central California and, er, hopefully very well-compensated.
          </figcaption>
        </figure>
        <img
          className="ml-40 mt-30 w-80 h-100"
          src="./image/wegetables3.jpg"
        />
      </div>

      <div className="flex justify-start text-left p-10 pr-20 font-sans">
        <div>
          <h3 className="ml-10 w-50 font-bold ">WHAT WE BEILIEVE :</h3>
        </div>
        <p>
          We believe in produce. Tasty produce. Produce like:
          <br />
          <br />
          Apples. Oranges. Limes. Lemons. Guavas. Carrots. Cucumbers. Jicamas.
          Cauliflowers. Brussels sprouts. Shallots. Japanese eggplants.
          Asparagus. Artichokes—Jerusalem artichokes, too. Radishes. Broccoli.
          Baby broccoli. Broccolini. Bok choy. Scallions. Ginger. Cherries.
          Raspberries. Cilantro. Parsley. Dill.
          <br />
          <br />
          What are we forgetting?
          <br />
          <br />
          Oh! Onions. Yams. Avocados. Lettuce. Arugula (to some, “rocket”).
          Persian cucumbers, in addition to aforementioned “normal” cucumbers.
          Artichokes. Zucchinis. Pumpkins. Squash (what some cultures call
          pumpkins). Sweet potatoes and potato-potatoes. Jackfruit. Monk fruit.
          Fruit of the Loom. Fruits of our labor (this website). Sorrel.
          Pineapple. Mango. Gooseberries. Blackberries. Tomatoes. Heirloom
          tomatoes. Beets. Chives. Corn. Endive. Escarole, which, we swear,
          we’re vendors of organic produce, but if you asked us to describe what
          escaroles are...
        </p>
      </div>
    </main>
  );
}

export default Main;
