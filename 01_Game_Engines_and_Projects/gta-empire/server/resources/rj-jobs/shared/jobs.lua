-- RJ Jobs — Job Definitions
-- Edit here to add/remove jobs. Auto-syncs to ESX DB on server start.
RJJobs = {
    unemployed = {
        label = 'Unemployed',
        grades = { { name='unemployed', label='Unemployed', salary=200 } }
    },
    police = {
        label = 'RJ City Police Department',
        grades = {
            { name='cadet',      label='Cadet',      salary=800  },
            { name='officer',    label='Officer',    salary=1200 },
            { name='detective',  label='Detective',  salary=1500 },
            { name='sergeant',   label='Sergeant',   salary=1800 },
            { name='lieutenant', label='Lieutenant', salary=2200 },
            { name='chief',      label='Chief',      salary=3000 }
        }
    },
    ems = {
        label = 'Emergency Medical Services',
        grades = {
            { name='trainee', label='Trainee EMT', salary=700  },
            { name='emt',     label='EMT',         salary=1000 },
            { name='medic',   label='Medic',       salary=1400 },
            { name='doctor',  label='Doctor',      salary=2000 },
            { name='chief',   label='Chief of EMS',salary=2800 }
        }
    },
    mechanic = {
        label = 'RJ Motors Customs',
        grades = {
            { name='apprentice', label='Apprentice',  salary=600  },
            { name='mechanic',   label='Mechanic',    salary=900  },
            { name='senior',     label='Senior Mech', salary=1200 },
            { name='manager',    label='Manager',     salary=1800 }
        }
    }
}
