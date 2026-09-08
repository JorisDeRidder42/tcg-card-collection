import React, { useState } from 'react';
import { Navbar, Container, Nav, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { VscSearch, VscBookmark, VscHome } from 'react-icons/vsc';

const AppNavbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className="border-bottom border-secondary border-opacity-25 shadow-lg py-3"
      style={{
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 1000,
      }}
    >
      <Container>
        {/* Logo / Brand */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold text-light d-flex align-items-center gap-2"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
        >
          <span className="p-2 rounded-3 d-flex align-items-center justify-content-center text-white">
            ⚡
          </span>
          <span>Pokémon TCG</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar-nav"
          className="border-secondary bg-dark text-light"
        />

        <Navbar.Collapse id="main-navbar-nav">
          {/* Globale Zoekbalk in het midden */}
          <Form
            onSubmit={handleSearch}
            className="d-flex mx-auto my-3 my-lg-0 w-100"
            style={{ maxWidth: '420px' }}
          >
            <div className="input-group">
              <Form.Control
                type="search"
                placeholder="Zoek Pokémon kaart..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-dark text-light border-secondary shadow-none px-3 py-2"
                style={{
                  borderRadius: '10px 0 0 10px',
                  backgroundColor: 'rgba(30, 41, 59, 0.6) !important',
                }}
              />
              <Button
                type="submit"
                className="border-secondary text-white px-3"
                style={{
                  borderRadius: '0 10px 10px 0',
                  background:
                    'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
                  border: 'none',
                }}
              >
                <VscSearch size={18} />
              </Button>
            </div>
          </Form>

          {/* Navigatielinks rechts */}
          <Nav className="ms-auto align-items-lg-center gap-2 mt-2 mt-lg-0">
            <Nav.Link
              as={Link}
              to="/"
              className="text-light px-3 py-2 rounded-3 d-flex align-items-center gap-2"
              style={{ transition: 'background 0.2s ease' }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor =
                  'rgba(255, 255, 255, 0.05)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = 'transparent')
              }
            >
              <VscHome size={18} /> Sets
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/saved"
              className="text-light px-3 py-2 rounded-3 d-flex align-items-center gap-2"
              style={{ transition: 'background 0.2s ease' }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor =
                  'rgba(255, 255, 255, 0.05)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = 'transparent')
              }
            >
              <VscBookmark size={18} /> Verzameling
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
