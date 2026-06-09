export type LegalSection = {
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const legal = {
  title: 'Política de Tratamiento de Datos Personales',
  responsible: 'Gabriel Rincón',
  contactEmail: 'g.rincon@colmenia.co',
  jurisdiction: 'Colombia',
  effectiveDate: '8 de junio de 2026',
  lawRef: 'Ley 1581 de 2012 y su Decreto Reglamentario 1377 de 2013',
  intro:
    'HIVE AI Film Fest respeta tu privacidad. Esta Política describe cómo recolectamos, ' +
    'usamos, almacenamos y protegemos tus datos personales, en cumplimiento del régimen ' +
    'colombiano de protección de datos (Ley 1581 de 2012 y Decreto 1377 de 2013). Al ' +
    'entregarnos tus datos y aceptar esta Política, autorizas su tratamiento en los términos aquí descritos.',
  sections: [
    {
      num: '01',
      title: 'Responsable del Tratamiento',
      paragraphs: [
        'El responsable del tratamiento de tus datos personales es Gabriel Rincón, organizador de HIVE AI Film Fest, con domicilio en Colombia.',
        'Para cualquier petición, queja o reclamo (PQR) relacionado con tus datos, puedes escribir a g.rincon@colmenia.co.',
      ],
    },
    {
      num: '02',
      title: 'Definiciones',
      paragraphs: ['Para efectos de esta Política, se entiende por:'],
      bullets: [
        'Titular: persona natural cuyos datos personales son objeto de tratamiento.',
        'Tratamiento: cualquier operación sobre datos personales, como recolección, almacenamiento, uso, circulación o supresión.',
        'Dato sensible: dato que afecta la intimidad del titular o cuyo uso indebido puede generar discriminación (p. ej., imagen o voz de una persona identificable).',
        'Encargado del tratamiento: persona que realiza el tratamiento por cuenta del responsable (p. ej., nuestro proveedor de almacenamiento).',
        'Autorización: consentimiento previo, expreso e informado del titular para tratar sus datos.',
      ],
    },
    {
      num: '03',
      title: 'Datos que recolectamos y finalidad',
      paragraphs: [
        'Recolectamos únicamente los datos que nos entregas voluntariamente al inscribirte, según tu rol:',
      ],
      bullets: [
        'Creador: nombre, correo electrónico, ciudad/país, nivel de experiencia, herramientas de IA, enlace a portafolio y cómo nos conociste. Finalidad: gestionar tu inscripción al open call y la curaduría.',
        'Audiencia: nombre, correo electrónico y ciudad. Finalidad: enviarte información del festival, programa y eventos.',
        'Patrocinador: empresa, nombre, correo electrónico, categoría de interés y mensaje. Finalidad: gestionar el contacto comercial y la relación de patrocinio.',
      ],
    },
    {
      num: '04',
      title: 'Contenido audiovisual',
      paragraphs: [
        'Cuando habilitemos la carga de contenido audiovisual (cortometrajes y materiales relacionados), al subirlos el creador declara y garantiza que es titular de los derechos de autor de la obra o cuenta con autorización para utilizarla, y autoriza su exhibición y difusión en el marco del festival.',
        'Si en el contenido aparecen personas identificables, el creador se compromete a contar con la autorización de uso de imagen y voz de dichas personas. El tratamiento de imagen y voz se considera dato sensible y requiere autorización expresa.',
        'Si el contenido involucra a menores de edad, su tratamiento se realizará atendiendo el interés superior del menor y solo con autorización de sus representantes legales, conforme a la ley.',
      ],
    },
    {
      num: '05',
      title: 'Encargados y transferencia internacional',
      paragraphs: [
        'Tus datos se almacenan en la plataforma Airtable, cuyos servidores están ubicados en los Estados Unidos. Airtable actúa como Encargado del Tratamiento por cuenta nuestra.',
        'Esto implica una transferencia internacional de tus datos, la cual autorizas al aceptar esta Política. Adoptamos medidas razonables para que dicho encargado proteja la información conforme a estándares adecuados.',
      ],
    },
    {
      num: '06',
      title: 'Derechos del Titular',
      paragraphs: ['Como titular de los datos, tienes derecho a:'],
      bullets: [
        'Conocer, actualizar y rectificar tus datos personales.',
        'Solicitar prueba de la autorización otorgada.',
        'Ser informado sobre el uso que se ha dado a tus datos.',
        'Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley.',
        'Revocar la autorización y/o solicitar la supresión de tus datos, cuando no exista un deber legal o contractual de conservarlos.',
        'Acceder de forma gratuita a tus datos personales.',
      ],
    },
    {
      num: '07',
      title: 'Procedimiento para consultas y reclamos (PQR)',
      paragraphs: [
        'Puedes ejercer tus derechos escribiendo a g.rincon@colmenia.co, indicando tu nombre, el motivo de tu solicitud y los datos de contacto.',
        'Las consultas serán atendidas en un término máximo de diez (10) días hábiles. Los reclamos serán atendidos en un término máximo de quince (15) días hábiles, prorrogables conforme a la ley cuando sea necesario.',
      ],
    },
    {
      num: '08',
      title: 'Seguridad de la información',
      paragraphs: [
        'Adoptamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra acceso no autorizado, pérdida, alteración o uso indebido, dentro de las limitaciones propias de los servicios tecnológicos utilizados.',
      ],
    },
    {
      num: '09',
      title: 'Cookies',
      paragraphs: [
        'Este sitio utiliza únicamente cookies estrictamente necesarias para su funcionamiento. No utilizamos cookies de analítica ni de seguimiento de terceros con fines publicitarios.',
      ],
    },
    {
      num: '10',
      title: 'Vigencia',
      paragraphs: [
        'Esta Política entra en vigencia el 8 de junio de 2026. Las bases de datos en las que se almacena tu información permanecerán vigentes mientras se mantengan las finalidades del tratamiento o hasta que solicites la supresión de tus datos.',
        'Cualquier cambio sustancial en esta Política será comunicado a través de este sitio web.',
      ],
    },
  ] as LegalSection[],
};
