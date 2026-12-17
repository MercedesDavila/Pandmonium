
import React, { Component } from "react";

import Navbar from "../navbar";
import AccountPerGuest from "../account_guest";
import GreenRectangle from "../green_rectangle";
import firebase from "../../firebase";

class ShowPedido extends Component {
  render() {
    const { pedidos } = this.props;

    if (pedidos.length === 0) {
      return (
        <div className="table-detail-container">
          <p>No hay pedidos registrados para esta mesa.</p>
        </div>
      );
    }

    return (
      <div className="table-detail-container">

        {pedidos.map((pedido, index) => (
          <div className="pedido-detail-card" key={pedido.id}>

            <div className="people-number-detail">
              <span className="data-detail" style={{ fontWeight: 700 }}>
                Pedido #{index + 1}
              </span>
              <br />

              <span className="data-detail" style={{ fontWeight: 700 }}>
                Fecha: {pedido.date}
              </span>
              <br />

              <span className="data-detail" style={{ fontWeight: 700 }}>
                Hora: {pedido.dateHour}
              </span>
              <br />
            </div>

            <AccountPerGuest
              completeArray={pedido.completeArray}
            />

            <hr />

          </div>
        ))}

      </div>
    );
  }
}

class DetailPlace extends Component {

  constructor(props) {
    super(props);

    this.state = {
      nametable: null,
      name: null,
      pedidos: [],
      loading: true,
      error: null
    };
  }

  componentDidMount() {

    const nametable = localStorage.getItem("nametable");

    this.setState({ nametable });

    if (!nametable) {
      this.setState({
        loading: false,
        error: "No se encontró una mesa seleccionada."
      });
      return;
    }

    const db = firebase.firestore();

    db.collection("pedidos")
      .where("table", "==", nametable)
      .get()
      .then(snapshot => {

        const pedidos = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        this.setState({
          pedidos,
          name: pedidos.length > 0 ? pedidos[0].name : null,
          loading: false
        });

        console.log("Pedidos encontrados:", pedidos);

      })
      .catch(error => {

        console.error("Error consultando pedidos:", error);

        this.setState({
          loading: false,
          error: "No se pudieron consultar los pedidos."
        });

      });
  }

  render() {

    return (
      <div className="detail_screen">

        <Navbar />

        <GreenRectangle
          classCSS="rectangle-tabar-detail"
          nametable={this.state.nametable}
          name={this.state.name}
        />

        {this.state.loading ? (

          <p>Consultando pedidos...</p>

        ) : this.state.error ? (

          <p>{this.state.error}</p>

        ) : (

          <ShowPedido
            pedidos={this.state.pedidos}
          />

        )}

      </div>
    );
  }
}

export default DetailPlace;
