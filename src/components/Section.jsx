const Section = ({titulo, children, titleAlign = "center"}) => {
    return (
      <>
        <section>
          <h1 style={{ textAlign: `${titleAlign}` }}>{titulo}</h1>
          <div className="flex px-24 justify-between">{children}</div>
        </section>
      </>
    );
}

export default Section